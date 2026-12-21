// template.marko
_shells({ a: "a !a1 a2; ;<button>x</button>" });
function $attrs() {
	console.log("spread");
}
_resume("a0", $attrs);
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const attrs = {
		title: input.title,
		onClick: $attrs
	};
	_html(`<button${_attrs_partial(attrs, { "on-click": 1 }, "a", $scope0_id, "button", 0, $scope0_reason, 0)}>x</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "a1");
	_script($scope0_id, "a2");
	_scope($scope0_id, {});
}, 1);
