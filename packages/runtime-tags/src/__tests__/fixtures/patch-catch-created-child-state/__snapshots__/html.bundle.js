// tags/child.marko
const $setup$1 = [[]];
_shells({ b: "b;D%c%;<span><!> <!></span>" });
var child_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<span>${_text_mark($scope0_id, "a", input.message, _write_guard($scope0_reason, 0), $scope0_reason, 0)} ${_text_mark($scope0_id, "b", input.count, _write_guard($scope0_reason, 1) * 2, $scope0_reason, 1)}</span>`);
	_scope($scope0_id, {});
});

// template.marko
function boom(msg) {
	throw new Error(msg);
}
const $setup = [[[
	"Tc",
	"a5",
	"a4"
]], ["a6"]];
_shells({
	a4: [[
		["a0"],
		[],
		["a>", $setup$1]
	]],
	a5: "a5;D ;<p> </p>",
	a: [$setup, "; D l%;<button> </button><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_fail__OR__input_msg = _unfilled_if($scope0_reason, 0), $cg__input_fail = _client_guard($scope0_reason, 1), $wg__input_fail__OR__input_msg = _write_guard($scope0_reason, 0), $cg__input_msg = _client_guard($scope0_reason, 2), $wi__input_fail = _write_if($scope0_reason, 1), $wi__input_msg = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $count__closures = /* @__PURE__ */ new Set();
	const $input_fail__closures = /* @__PURE__ */ new Set();
	const $input_msg__closures = /* @__PURE__ */ new Set();
	let count = 0;
	_html(`<button>${_text_mark($scope0_id, "b", count)}</button>${_el_mark($scope0_id, "a")}`);
	_try($scope0_id, "c", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "a", input.fail ? boom(input.msg) : input.msg, $wg__input_fail__OR__input_msg, $scope0_reason, 0)}</p>`);
		_unfilled_if($scope0_reason, 1) && $cg__input_fail && _patch_subscribe($scope1_id, "a1");
		_unfilled_if($scope0_reason, 2) && $cg__input_msg && _patch_subscribe($scope1_id, "a2");
		_patch_render($scope1_id, "a3", ((_filled_guard($scope0_reason, 1) ? " ^f" : "") + (_filled_guard($scope0_reason, 2) ? " ^g" : "")).slice(1), $scope0_reason, 0);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_msg__closures, _subscribe(_unfilled_if($scope0_reason, 1) && $input_fail__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }), $cg__input_fail && "a1", $wg__input_fail__OR__input_msg), $cg__input_msg && "a2", $wg__input_fail__OR__input_msg);
		$wg__input_fail__OR__input_msg || _resume_branch($scope1_id);
	}, void 0, (err) => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_set_scope_reason(12);
		const $childScope = _peek_scope_id($scope2_id, "a", 0);
		child_default({
			message: err.message,
			count
		});
		_patch_child_end();
		_subscribe($count__closures, _scope($scope2_id, {
			_: _scope_with_id($scope0_id),
			a: _existing_scope($childScope)
		}), "a0", 0);
		_resume_branch($scope2_id);
	}, 0, "a4", "a5");
	_script($scope0_id, "a6");
	_patch_let($scope0_id, "a7", count);
	_scope($scope0_id, {
		f: $wi__input_msg && $ui__input_fail__OR__input_msg && input.fail,
		g: $wi__input_fail && $ui__input_fail__OR__input_msg && input.msg,
		h: count,
		k: $count__closures,
		i: $wi__input_fail && $ui__input_fail__OR__input_msg && $input_fail__closures,
		j: $wi__input_msg && $ui__input_fail__OR__input_msg && $input_msg__closures
	}) || (_filled_guard($scope0_reason, 1) && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xf", input.fail, !_server_guard($scope0_reason, 1)), _filled_guard($scope0_reason, 2) && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "xg", input.msg, !_server_guard($scope0_reason, 2)));
}, 1);
