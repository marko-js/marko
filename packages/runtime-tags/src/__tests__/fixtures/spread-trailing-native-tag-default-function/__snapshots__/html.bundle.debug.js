// template.marko
function $onClick(_, el) {
	el.textContent = "clicked";
}
_resume("__tests__/template.marko/fn/$onClick#0", $onClick);
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const { onClick, ...rest } = input;
	_html("<button");
	_attrs_content({
		onClick: $onClick,
		...rest
	}, "#button/0", $scope0_id, "button");
	_html(`</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/template.marko/effect/rest#1");
	_scope($scope0_id, {}, "__tests__/template.marko", 0, { "EventAttributes:#button/0": ["...rest", "2:58"] });
}, 1);
