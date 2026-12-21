// tags/grand.marko
const $template$1 = "<div></div>";
const $setup$1 = [[]];
_shells({ c: "c; ;<div></div>" });
var grand_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_v = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html(`<div></div>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "c0", 1, $fg__input_v);
	_scope($scope0_id, { d: input.v }) || $fg__input_v && _patch_write($scope0_id, "xd", input.v, !_server_guard($scope0_reason, 0));
});

// tags/child.marko
const $template = $template$1;
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&`)(" b");
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({ b: [$setup, `;${((_w0) => `/${_w0}&`)(" b")};${$template$1}`] });
var child_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	let o = input.opts;
	_set_scope_reason(2);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	grand_default({ v: o.label });
	_patch_child_end();
	_filled_guard($scope0_reason, 0) && ($scope0_page || _patch_let($scope0_id, "b0", { label: o?.label }));
	_scope($scope0_id, { a: _existing_scope($childScope) });
});

// template.marko
_shells({
	a: "a;b%;<!><!><!>",
	a0: [[
		[],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks)};${$template}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 0), $fg__input_label = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 1) << 1);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			child_default({ opts: {
				label: input.label,
				n: "SECRET_"
			} });
			_patch_child_end();
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "a1");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a0"], $scope0_reason, 0);
	$fg__input_label && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "a1", "e");
	_scope($scope0_id, { e: _write_if($scope0_reason, 0) && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.label }) || $fg__input_label && $ui__input_show && _patch_write($scope0_id, "xe", input.label, !_server_guard($scope0_reason, 1));
}, 1);
