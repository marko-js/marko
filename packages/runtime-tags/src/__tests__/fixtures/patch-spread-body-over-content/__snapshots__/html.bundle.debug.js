// tags/wrap.marko
const $template$1 = "<div>own</div>";
const $walks$1 = " b";
const $setup$1 = [[], ["__tests__/tags/wrap.marko/effect/input#0"]];
_shells({ "__tests__/tags/wrap.marko": "__tests__/tags/wrap.marko !__tests__/tags/wrap.marko/effect/input#0; ;<div>own</div>" });
var wrap_default = _template("__tests__/tags/wrap.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<div${_attrs(input, "#div/0", $scope0_id, "div", 0, $scope0_reason, 0)}>own</div>${_el_mark($scope0_id, "#div/0")}`);
	_script($scope0_id, "__tests__/tags/wrap.marko/effect/input#0");
	_scope($scope0_id, {}, "__tests__/tags/wrap.marko", 0, { "EventAttributes:#div/0": ["...input", "1:9"] });
});

// template.marko
const $template = $template$1;
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&`)(" b");
const $setup = [
	[],
	[],
	["#childScope/0>", $setup$1]
];
_shells({
	"__tests__/template.marko/content#0": "__tests__/template.marko/content#0,caller",
	"__tests__/template.marko": [$setup, `;${((_w0) => `/${_w0}&`)(" b")};${$template$1}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	wrap_default({
		title: input.title,
		content: _content("__tests__/template.marko/content#0", () => {
			_scope_reason();
			const $scope1_id = _scope_id();
			_html("caller");
		}, $scope0_id, 1)
	});
	_patch_child_end();
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
