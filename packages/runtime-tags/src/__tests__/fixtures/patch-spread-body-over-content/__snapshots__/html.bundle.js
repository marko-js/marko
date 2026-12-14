// tags/wrap.marko
const $template = "<div>own</div>";
const $setup$1 = [[], ["b0"]];
_shells({ b: "b !b0; ;<div>own</div>" });
var wrap_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<div${_attrs(input, "a", $scope0_id, "div", 0, $scope0_reason, 0)}>own</div>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "b0");
	_scope($scope0_id, {});
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({
	a0: "a0,caller",
	a: [$setup, `;${((_w0) => `/${_w0}&`)(" b")};${$template}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	wrap_default({
		title: input.title,
		content: _content("a0", () => {
			_scope_reason();
			_scope_id();
			_html("caller");
		}, $scope0_id, 0)
	});
	_patch_child_end();
	_scope($scope0_id, { a: _existing_scope($childScope) });
}, 1);
