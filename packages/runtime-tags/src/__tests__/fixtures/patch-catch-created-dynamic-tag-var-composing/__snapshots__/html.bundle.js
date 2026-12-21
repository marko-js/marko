// tags/label-suffix.marko
const $template = "<u> </u>";
const $setup$2 = [[]];
_shells({ c: "c;D ;<u> </u>" });
var label_suffix_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<u>${_text_mark($scope0_id, "a", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</u>`);
	_scope($scope0_id, {});
});

// tags/huge-label.marko
const $setup$1 = [
	[],
	[],
	["b>", $setup$2]
];
_shells({ b: [$setup$1, `;${((_w0) => `D l/${_w0}&`)("D l")};${((_w0) => `<em> </em>${_w0}`)($template)}`] });
var huge_label_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<em>${_text_mark($scope0_id, "a", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</em>`);
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "b", 0);
	label_suffix_default({ label: input.label });
	_patch_child_end();
	const $return = input.label + "!";
	_scope($scope0_id, { b: _existing_scope($childScope) });
	return $return;
});

// tags/tiny-label.marko
_shells({ d: "d;D ;<b> </b>" });
var tiny_label_default = _template("d", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<b>${_text_mark($scope0_id, "a", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</b>`);
	const $return = input.label + "?";
	_scope($scope0_id, {});
	return $return;
});

// template.marko
function boom() {
	throw new Error("SHOWN_message");
}
const $setup = [[[
	"Ta",
	"a8",
	"a1"
]]];
_shells({
	a8: "a8;D ;<p> </p>",
	a1: "a1",
	a: [$setup, ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_big = _client_guard($scope0_reason, 1), $cg__input_label = _client_guard($scope0_reason, 2), $cg__input_fail = _client_guard($scope0_reason, 3), $wg__input_fail = _write_guard($scope0_reason, 3), $wi__input_fail = _write_if($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const $input_big__closures = /* @__PURE__ */ new Set();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $input_fail__closures = /* @__PURE__ */ new Set();
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html(`<p>${_text_mark($scope2_id, "a", input.fail ? boom() : "ok", $wg__input_fail, $scope0_reason, 3)}</p>`);
		_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope2_id, "a4", $cg__input_fail);
		_subscribe(_unfilled_if($scope0_reason, 3) && $input_fail__closures, _scope($scope2_id, { _: $wi__input_fail && _scope_with_id($scope0_id) }), $cg__input_fail && "a4", $wg__input_fail);
		$wg__input_fail || _resume_branch($scope2_id);
	}, void 0, (err) => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<b>${_text_mark($scope1_id, "a", err.message, 1, 4, 0)}</b>`);
		const $inputbigBigSmall_scope = _peek_scope_id();
		let v = _dynamic_tag($scope1_id, "b", _client_renders($scope0_reason, 0) ? 0 : input.big ? huge_label_default : tiny_label_default, { label: input.label }, 5, 0, 0, 1, $scope0_reason, 0);
		_var($scope1_id, "c", $inputbigBigSmall_scope, "a0");
		_html(`<i>${_text_mark($scope1_id, "d", v, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</i>`);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "a2");
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "a3");
		_patch_render($scope1_id, "a7", ((_filled_guard($scope0_reason, 1) ? " ^d" : "") + (_filled_guard($scope0_reason, 2) ? " ^e" : "")).slice(1), $scope0_reason, 0);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _subscribe(_unfilled_if($scope0_reason, 1) && $input_big__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_big && "a2"), $cg__input_label && "a3");
	}, 0, "a1", "a8");
	_scope($scope0_id, {
		d: input.big,
		e: input.label,
		g: _write_if($scope0_reason, 1) && $input_big__closures,
		h: _write_if($scope0_reason, 2) && $input_label__closures,
		i: $wi__input_fail && _unfilled_if($scope0_reason, 3) && $input_fail__closures
	}) || (_filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "xd", input.big, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "a5", "d"), _filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "xe", input.label, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "a6", "e"));
}, 1);
