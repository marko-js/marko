// template.marko
const $setup = [[[
	"Tc",
	"a7",
	"a6",
	"a5"
]], ["a8"]];
_shells({
	a10: "a10;D ;<p> </p>",
	a6: "a6",
	a11: "a11;D%c%;<em><!> <!></em>",
	a7: [[[
		["Pa", "a11"],
		["Pb", "a10"],
		"a4"
	]], ";b%b%;<!><!><!><!>"],
	a: [$setup, "; Db%l%bD ;<button>retry <!></button><!><output> </output>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_msg = _client_guard($scope0_reason, 1), $wg__input_promise = _write_guard($scope0_reason, 0), $wg__input_msg = _write_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_msg__closures = /* @__PURE__ */ new Set();
	const $input_promise__closures = /* @__PURE__ */ new Set();
	const $input_second__closures = /* @__PURE__ */ new Set();
	const $attempt__closures = /* @__PURE__ */ new Set();
	let attempt = 1;
	_html(`<button>retry ${_text_mark($scope0_id, "b", attempt, 2)}</button>${_el_mark($scope0_id, "a")}`);
	_try($scope0_id, "c", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", input.promise, (v) => {
			const $scope2_id = _scope_id();
			_html(`<em>${_text_mark($scope2_id, "a", v, $wg__input_promise, $scope0_reason, 0)} ${_text_mark($scope2_id, "b", input.msg, $wg__input_msg * 2, $scope0_reason, 1)}</em>`);
			_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope2_id, "a0", $cg__input_msg);
			_subscribe(_unfilled_if($scope0_reason, 1) && $input_msg__closures, _scope($scope2_id, {}), $cg__input_msg && "a0", $wg__input_promise || $wg__input_msg);
			$wg__input_promise || $wg__input_msg || _resume_branch($scope2_id);
		}, 1, 0, 1, 0, $scope0_reason, 0);
		_await($scope1_id, "b", input.second, (w) => {
			const $scope5_id = _scope_id();
			_html(`<p>${_text_mark($scope5_id, "a", w)}</p>`);
			_scope($scope5_id, {});
		}, 1, 1, 1);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "a1", 1);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "a2", 1);
		_patch_render($scope1_id, "a3", _filled_guard($scope0_reason, 2) && "^i");
		_subscribe($attempt__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_second__closures, _subscribe(_unfilled_if($scope0_reason, 0) && $input_promise__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), _client_guard($scope0_reason, 0) && "a1", 0), _client_guard($scope0_reason, 2) && "a2", 0), "a4", 0);
		_resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		_scope_id();
		_html("Loading");
	}, (err) => {
		_scope_reason();
		const $scope4_id = _scope_id();
		_html(`<b>${_text_mark($scope4_id, "a", err.message, 1, 4, 0)}</b>`);
		_scope($scope4_id, {});
	}, "a5", "a6", "a7");
	_html(`<output>${_text_mark($scope0_id, "d", input.msg, $wg__input_msg, $scope0_reason, 1)}</output>`);
	_script($scope0_id, "a8");
	_patch_let($scope0_id, "a9", attempt);
	_scope($scope0_id, {
		i: input.second,
		j: attempt,
		l: _write_if($scope0_reason, 1) && _unfilled_if($scope0_reason, 1) && $input_msg__closures,
		k: _write_if($scope0_reason, 0) && _unfilled_if($scope0_reason, 0) && $input_promise__closures,
		m: _write_if($scope0_reason, 2) && $input_second__closures,
		n: $attempt__closures
	}) || _filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "xi", input.second, !_server_guard($scope0_reason, 2));
}, 1);
