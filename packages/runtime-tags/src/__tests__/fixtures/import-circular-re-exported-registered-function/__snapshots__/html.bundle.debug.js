// tags/chain-b.marko
function bFn(message) {
	return message + "-b";
}
var chain_b_default = _template("__tests__/tags/chain-b.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html("<div>b</div>");
});

// tags/chain-a.marko
function aFn(message) {
	return message + "-a";
}
var chain_a_default = _template("__tests__/tags/chain-a.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html("<div>a</div>");
});

// template.marko
_resume("__tests__/tags/chain-b.marko/export/bFn#0", bFn);
_resume("__tests__/tags/chain-a.marko/export/aFn#0", aFn);
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let first = aFn;
	let second = bFn;
	let message = "start";
	_html(`<button>go</button>${_el_mark($scope0_id, "#button/0")}<div>${_text_mark($scope0_id, "#text/1", message)}</div>`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {
		first,
		second,
		message
	}, "__tests__/template.marko", 0, {
		first: "4:6",
		second: "5:6",
		message: "6:6"
	});
}, 1);
