// tags/child.marko
var child_default = _template("__tests__/tags/child.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html(`<button>press</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/tags/child.marko/effect#0");
	_scope($scope0_id, { getRef: input.getRef }, "__tests__/tags/child.marko", 0, { getRef: "1:10" });
});

// tags/keeper.marko
function refOf(rest) {
	return rest.getRef();
}
var keeper_default = _template("__tests__/tags/keeper.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const { label, ...rest } = input;
	const ref = refOf(rest);
	_html(`<button>${_text_mark($scope0_id, "#text/1", label, _write_guard($scope0_reason, 0))}</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/tags/keeper.marko/effect#0");
	_scope($scope0_id, { ref }, "__tests__/tags/keeper.marko", 0, { ref: "5:8" });
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const el = _el($scope0_id, "__tests__/template.marko/getter/el#0");
	_html(`<div></div>${_el_mark($scope0_id, "#div/0")}`);
	_dynamic_tag($scope0_id, "#text/1", input.keep ? keeper_default : child_default, {
		label: "keep",
		getRef: _resume_scoped(function() {
			return el;
		}, "__tests__/template.marko/fn/$getRef#1", $scope0_id)
	}, 0, 0, _write_guard($scope0_reason, 0));
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
