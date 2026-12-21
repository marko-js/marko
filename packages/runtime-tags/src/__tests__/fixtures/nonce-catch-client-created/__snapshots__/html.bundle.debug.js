// template.marko
function boom() {
	throw new Error("boom");
}
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $fail__closures = new Set();
	let fail = false;
	_html(`<button>show</button>${_el_mark($scope0_id, "#button/0")}`);
	_try($scope0_id, "#text/1", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "#text/0", fail ? boom() : "ok")}</p>`);
		_subscribe($fail__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "6:2"), "__tests__/template.marko/subscribe/fail#1");
	}, void 0, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html(`<script${_attr_nonce()}>window.fromCatch = 1<\/script><style${_attr_nonce()}>.d { color: purple }</style>`);
	}, 0, "__tests__/template.marko/content#2");
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, { "ClosureScopes:fail/3": $fail__closures }, "__tests__/template.marko", 0);
}, 1);
