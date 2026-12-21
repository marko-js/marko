// template.marko
const $template = "<button>x</button>";
const $walks = " b";
const $setup = [[], ["__tests__/template.marko/effect/attrs#1", "__tests__/template.marko/effect#2"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect/attrs#1 __tests__/template.marko/effect#2; ;<button>x</button>" });
function $attrs() {
	console.log("spread");
}
_resume("__tests__/template.marko/fn/$attrs#0", $attrs);
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const attrs = {
		title: input.title,
		onClick: $attrs
	};
	_html(`<button${_attrs_partial(attrs, { "on-click": 1 }, "#button/0", $scope0_id, "button", 0, $scope0_reason, 0)}>x</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/template.marko/effect/attrs#1");
	_script($scope0_id, "__tests__/template.marko/effect#2");
	_scope($scope0_id, {}, "__tests__/template.marko", 0, { "EventAttributes:#button/0": ["...attrs", "2:12"] });
}, 1);
