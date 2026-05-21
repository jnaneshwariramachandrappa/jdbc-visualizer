import React, { useState } from "react";

export default function JDBCVisualizer() {
  const modules = [
    "Statement",
    "PreparedStatement",
    "Batch Processing",
    "BLOB",
    "CLOB",
  ];

  const codeSamples = {
    Statement: `String SELECT_QUERY = "SELECT * FROM employee";\n\nStatement stmt = con.createStatement();\n\nResultSet res = stmt.executeQuery(SELECT_QUERY);`,

    PreparedStatement: `String INSERT_QUERY =\n"INSERT INTO employee VALUES(?,?,?,?,?)";\n\nPreparedStatement pstmt =\ncon.prepareStatement(INSERT_QUERY);\n\npstmt.setInt(1,101);\npstmt.setString(2,\"Ravi\");\n\npstmt.executeUpdate();`,

    "Batch Processing": `PreparedStatement pstmt =\ncon.prepareStatement(INSERT_QUERY);\n\npstmt.addBatch();\npstmt.addBatch();\n\npstmt.executeBatch();`,

    BLOB: `FileInputStream fis =\nnew FileInputStream(\"profile.jpg\");\n\npstmt.setBinaryStream(1,fis);`,

    CLOB: `FileReader fr =\nnew FileReader(\"resume.txt\");\n\npstmt.setCharacterStream(1,fr);`,
  };

  const [activeModule, setActiveModule] = useState("Statement");
  const [running, setRunning] = useState(false);

  const runSimulation = () => {
    setRunning(true);
    setTimeout(() => setRunning(false), 3000);
  };

  return (
    <div className="min-h-screen bg-black text-white p-6 font-mono overflow-hidden">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
          JDBC Interactive Visualizer
        </h1>

        <div className="flex gap-3">
          <button
            onClick={runSimulation}
            className="px-5 py-2 rounded-2xl bg-cyan-500 hover:scale-105 transition shadow-lg shadow-cyan-500/50"
          >
            Run Program
          </button>

          <button className="px-5 py-2 rounded-2xl border border-purple-500 hover:bg-purple-500/20 transition">
            Next Step
          </button>
        </div>
      </div>

      <div className="flex gap-3 mb-6 flex-wrap">
        {modules.map((module) => (
          <button
            key={module}
            onClick={() => setActiveModule(module)}
            className={`px-4 py-2 rounded-xl transition-all ${
              activeModule === module
                ? "bg-gradient-to-r from-cyan-500 to-purple-500 shadow-lg"
                : "bg-zinc-900 border border-zinc-700 hover:border-cyan-400"
            }`}
          >
            {module}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-zinc-950 border border-cyan-500/30 rounded-3xl p-5 shadow-2xl shadow-cyan-500/10">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl text-cyan-400 font-bold">Java Code Studio</h2>
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
          </div>

          <pre className="bg-black rounded-2xl p-5 text-sm overflow-auto border border-zinc-800 leading-7 text-green-400 min-h-[500px]">
{`import java.sql.*;\n\npublic class Demo2 {\n\n  public static void main(String[] args) {\n\n    String url = \"jdbc:mysql://localhost:3309/jdbctap\";\n\n    Connection con =\n    DriverManager.getConnection(url,\"root\",\"root\");\n\n${codeSamples[activeModule]}\n\n  }\n}`}
          </pre>
        </div>

        <div className="relative bg-zinc-950 border border-purple-500/30 rounded-3xl p-5 overflow-hidden shadow-2xl shadow-purple-500/10">
          <h2 className="text-xl text-purple-400 font-bold mb-8">
            JDBC Visualization Engine
          </h2>

          <div className="flex items-center justify-between mt-16 relative">
            <div className="w-40 h-32 rounded-3xl bg-cyan-500/10 border border-cyan-400 flex items-center justify-center text-center backdrop-blur-md shadow-lg shadow-cyan-500/20">
              <div>
                <div className="text-4xl mb-2">☕</div>
                <div className="font-bold">Java App</div>
              </div>
            </div>

            <div className="absolute left-[30%] right-[30%] top-1/2 -translate-y-1/2 h-2 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full overflow-hidden">
              {running && (
                <div className="h-full w-24 bg-white blur-sm animate-pulse"></div>
              )}
            </div>

            <div className="w-40 h-32 rounded-3xl bg-purple-500/10 border border-purple-400 flex items-center justify-center text-center backdrop-blur-md shadow-lg shadow-purple-500/20">
              <div>
                <div className="text-4xl mb-2">🔌</div>
                <div className="font-bold">JDBC Driver</div>
              </div>
            </div>

            <div className="absolute left-[60%] right-[8%] top-1/2 -translate-y-1/2 h-2 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full overflow-hidden">
              {running && (
                <div className="h-full w-24 bg-white blur-sm animate-pulse"></div>
              )}
            </div>

            <div className="w-40 h-32 rounded-3xl bg-pink-500/10 border border-pink-400 flex items-center justify-center text-center backdrop-blur-md shadow-lg shadow-pink-500/20">
              <div>
                <div className="text-4xl mb-2">🗄️</div>
                <div className="font-bold">MySQL DB</div>
              </div>
            </div>
          </div>

          <div className="mt-20 grid grid-cols-3 gap-4">
            <div className="rounded-2xl bg-zinc-900 border border-cyan-500/20 p-4">
              <h3 className="text-cyan-400 font-bold mb-2">
                What Happens in Java
              </h3>
              <p className="text-zinc-300 text-sm leading-6">
                JDBC objects are created and SQL queries are executed through Java.
              </p>
            </div>

            <div className="rounded-2xl bg-zinc-900 border border-purple-500/20 p-4">
              <h3 className="text-purple-400 font-bold mb-2">
                Database Processing
              </h3>
              <p className="text-zinc-300 text-sm leading-6">
                MySQL receives queries and processes records internally.
              </p>
            </div>

            <div className="rounded-2xl bg-zinc-900 border border-pink-500/20 p-4">
              <h3 className="text-pink-400 font-bold mb-2">
                Why This Matters
              </h3>
              <p className="text-zinc-300 text-sm leading-6">
                Helps students understand internal JDBC workflow visually.
              </p>
            </div>
          </div>

          <div className="mt-10">
            <div className="flex justify-between text-xs uppercase tracking-widest text-zinc-400 mb-2">
              <span>Load Driver</span>
              <span>Create Connection</span>
              <span>Execute Query</span>
              <span>ResultSet</span>
            </div>

            <div className="h-3 rounded-full bg-zinc-800 overflow-hidden">
              <div
                className={`h-full bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 transition-all duration-1000 ${
                  running ? "w-full" : "w-1/4"
                }`}
              ></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
