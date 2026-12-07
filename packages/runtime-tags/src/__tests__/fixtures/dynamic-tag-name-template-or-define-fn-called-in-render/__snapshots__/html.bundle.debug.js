// tags/child.marko
var child_default = _template("__tests__/tags/child.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html(`<button>press</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/tags/child.marko_0");
	_scope($scope0_id, { getRef: input.getRef }, "__tests__/tags/child.marko", 0, { getRef: "1:10" });
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const el = _el($scope0_id, "__tests__/template.marko_0_#div#0");
	const Keeper = { content: _content_resume("__tests__/template.marko_1*content", ({ getRef }) => {
		const $scope1_id = _scope_id();
		_scope_reason();
		const ref = getRef();
		_html(`<button>keep</button>${_el_mark($scope1_id, "#button/0")}`);
		_script($scope1_id, "__tests__/template.marko_1");
		_scope($scope1_id, { ref }, "__tests__/template.marko", "2:2", { ref: "3:10" });
	}, $scope0_id) };
	_html(`<div></div>${_el_mark($scope0_id, "#div/0")}`);
	_dynamic_tag($scope0_id, "#text/1", input.keep ? Keeper : child_default, { getRef: _resume_scoped(function() {
		return el;
	}, "__tests__/template.marko_0/getRef", $scope0_id) }, 0, 0, _write_guard($scope0_reason, 0));
	_scope($scope0_id, { Keeper: _write_if($scope0_reason, 0) && Keeper }, "__tests__/template.marko", 0, { Keeper: "2:9" });
}, 1);
