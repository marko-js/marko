// template.marko
const $setup = [[[
	"Tc",
	"a7",
	"",
	"a2"
]], ["a3"]];
_shells({
	a6: "a6,<div id=done>done</div>",
	a7: [[[["Pa", "a6"]]], ";b%;<!><!><!>"],
	a: [$setup, "; D l%;<button> </button><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_msg = _client_guard($scope0_reason, 0), $wg__input_msg = _write_guard($scope0_reason, 0), $wi__input_promise = _write_if($scope0_reason, 1), $wi__input_msg = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_msg__closures = /* @__PURE__ */ new Set();
	const $input_promise__closures = /* @__PURE__ */ new Set();
	let count = 0;
	_html(`<button>${_text_mark($scope0_id, "b", count)}</button>${_el_mark($scope0_id, "a")}`);
	_try($scope0_id, "c", () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_await($scope2_id, "a", input.promise, () => {
			_scope_id();
			_html("<div id=done>done</div>");
		}, 1, 0, 0, 0, $scope0_reason, 1);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope2_id, "a1", 1);
		$wi__input_promise && _subscribe(_unfilled_if($scope0_reason, 1) && $input_promise__closures, _scope($scope2_id, { _: _scope_with_id($scope0_id) }), _client_guard($scope0_reason, 1) && "a1", 0);
		$wi__input_promise && _resume_branch($scope2_id);
	}, () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<em>loading ${_text_mark($scope1_id, "a", input.msg, $wg__input_msg * 2)}</em>`);
		$cg__input_msg && _patch_render($scope1_id, "a0");
		_subscribe($wi__input_msg && $input_msg__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_msg && "a0", $wg__input_msg);
	}, void 0, "a2");
	_script($scope0_id, "a3");
	_patch_let($scope0_id, "a5", count);
	_scope($scope0_id, {
		f: input.msg,
		h: count,
		i: $wi__input_msg && $input_msg__closures,
		j: $wi__input_promise && _unfilled_if($scope0_reason, 1) && $input_promise__closures
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xf", input.msg, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "a4", "f");
}, 1);
