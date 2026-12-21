// tags/other.marko
var other_default = _template("__tests__/tags/other.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let n = 0;
	_html(`<button>inc</button>${_el_mark($scope0_id, "#button/0")}`);
	const $return = Promise.resolve(n);
	_script($scope0_id, "__tests__/tags/other.marko/effect#0");
	_scope($scope0_id, { n }, "__tests__/tags/other.marko", 0, { n: "1:6" });
	return $return;
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $inputshowother_scope = _peek_scope_id();
	let v = _dynamic_tag($scope0_id, "#text/0", input.show && other_default, {}, 0, 0, 1, 1);
	_var($scope0_id, "#scopeOffset/1", $inputshowother_scope, "__tests__/template.marko/var/v#0");
	_await($scope0_id, "#text/2", v, (x) => {
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "#text/0", x)}</p>`);
		_script($scope1_id, "__tests__/template.marko/effect/x#1");
		_scope($scope1_id, { x }, "__tests__/template.marko", "3:2", { x: "3:8" });
	});
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
