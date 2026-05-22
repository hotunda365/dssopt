import './App.css'

const selectText = '--- 請選擇項目 ---'

function Field({ label, wide = false }: { label: string; wide?: boolean }) {
  return (
    <label className={`field ${wide ? 'wide' : ''}`}>
      <span>{label}</span>
      <input />
    </label>
  )
}

function SelectField({ label, wide = false }: { label: string; wide?: boolean }) {
  return (
    <label className={`field ${wide ? 'wide' : ''}`}>
      <span>{label}</span>
      <select defaultValue="">
        <option value="">{selectText}</option>
      </select>
    </label>
  )
}

function DateRange({ label }: { label: string }) {
  return (
    <div className="date-range">
      <span>{label}</span>
      <input />
      <button type="button">...</button>
      <em>至</em>
      <input />
      <button type="button">...</button>
    </div>
  )
}

function App() {
  return (
    <main className="terminal-frame">
      <section className="top-strip">
        <div className="ivrs-row">
          <label>▣ IVRS:</label>
          <input className="yellow-input long" />
          <label>接待編號:</label>
          <input className="yellow-input short" />
        </div>
        <input className="wide-top-input" />
      </section>

      <div className="orange-query">
        <button type="button">查詢</button>
      </div>

      <section className="case-toolbar" aria-label="個案內容工具列">
        <div className="case-toolbar-row case-toolbar-top">
          <span className="case-toolbar-title">個案內容</span>
          <span className="case-toolbar-tab">更改個案</span>
        </div>
        <div className="case-toolbar-row case-toolbar-actions">
          <button type="button" disabled>新增個案</button>
          <button type="button">更改</button>
          <button type="button">儲存</button>
          <button type="button" disabled>完成</button>

          <span className="toolbar-gap" />
          <button type="button">文件登記</button>
          <button type="button">列印登記記錄表</button>
          <button type="button">列印回條</button>
          <button type="button">重置條碼</button>

          <span className="toolbar-gap large" />
          <button type="button">函件內容</button>
          <button type="button">開立卷宗狀況</button>

          <span className="toolbar-gap large" />
          <button type="button">工作進度</button>
          <button type="button">常規性回覆</button>
          <button type="button">滿意度調查</button>
          <button type="button" className="cyan-button">移交</button>
        </div>
        <div className="case-number-row">
          <mark>090002/2012(001)</mark>
          <span>|</span>
          <strong>090002/2012(002)</strong>
          <span>|</span>
        </div>
      </section>

      <section className="work-area">
        <div className="button-line first-buttons">
          <button type="button">新增個案</button>
          <button type="button">新增接待</button>
          <button type="button">清空接待</button>
          <button type="button" className="right-button">工作清單</button>
        </div>

        <div className="green-title">
          <span>接待資料</span>
          <button type="button" disabled>儲存</button>
          <button type="button" disabled>更改</button>
          <button type="button" className="return-button">常規性回覆</button>
        </div>

        <section className="form-grid reception-grid">
          <Field label="接待編號:" />
          <Field label="來電/外撥號碼：" />
          <Field label="姓名 (中):" />
          <div className="ellipsis-field">
            <button type="button">...</button>
          </div>
          <SelectField label="性別:" />
          <SelectField label="查詢事宜:" />
          <SelectField label="接待狀況:" />
          <Field label="姓名 (葡):" />
          <SelectField label="接收方式:" />
          <Field label="備註:" wide />
          <Field label="SQR 編號:" />
          <SelectField label="系統接收類型：" />
        </section>

        <div className="orange-section-title">
          <span>搜尋</span>
          <button type="button">進階查詢</button>
          <button type="button">清空</button>
          <button type="button">本人接待</button>
        </div>

        <div className="grey-title">接待資料</div>
        <section className="form-grid compact-grid">
          <Field label="接待編號:" />
          <Field label="來電號碼：" />
          <Field label="姓名:" />
          <SelectField label="接待狀況:" />
          <SelectField label="接收方式:" />
          <DateRange label="接收日期:" />
        </section>

        <div className="blue-title">市民</div>
        <section className="form-grid compact-grid citizen-grid">
          <Field label="姓名:" />
          <Field label="電話：" />
          <Field label="地址：" />
        </section>

        <div className="case-title">
          <span>個案</span>
          <label><input type="radio" defaultChecked /> 新個案</label>
          <label><input type="radio" /> 舊個案</label>
        </div>
        <section className="form-grid compact-grid case-grid">
          <Field label="登記編號:" />
          <SelectField label="登記類別:" />
          <SelectField label="反映事宜：" />
          <Field label="姓名:" />
          <Field label="電話：" />
          <SelectField label="跟進座席:" />
          <DateRange label="接收日期:" />
          <button type="button" className="search-button">查詢</button>
        </section>

        <div className="result-title">搜尋結果：</div>
        <div className="list-title grey">接待列表：</div>
        <div className="list-title blue">市民列表：</div>
        <div className="list-title green">個案列表：</div>
      </section>

      <footer className="phone-bar">
        <div className="phone-status">Phone:</div>
        {['☎', '▮▶', '☎', '⌂', '↔', '♚', '▣', '〽', 'M'].map((icon) => (
          <button type="button" key={icon}>{icon}</button>
        ))}
        <span className="time-label">Time: 02:12</span>
        <span className="status-label">Status:</span>
        <span className="idle-box">IDLE</span>
        <select defaultValue="廣東話">
          <option>廣東話</option>
        </select>
        <button type="button" className="refresh">⟳</button>
        <div className="pager">◀◀ ◀ ▶ ▶▶</div>
        <div className="agent-box">Agent Name : Name_50001</div>
        <div className="counter-box">0<br />To Sel</div>
        <div className="counter-box">0<br />Voice Mail</div>
        <div className="counter-box">0<br />Fax</div>
      </footer>
    </main>
  )
}

export default App
