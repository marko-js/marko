// template.marko
function check(title, fail) {
	if (fail) {
		const err = new Error("boom " + title, { cause: /* @__PURE__ */ new Error("cause") });
		err.extra = "extra";
		throw err;
	}
	return title;
}
const $setup = [[[
	"Ta",
	"a9",
	"",
	"a5"
]]];
_shells({
	a8: "a8;D ;<em> </em>",
	a9: [[[["Pa", "a8"]]], ";b%;<!><!><!>"],
	a10: "a10;D ;<p> </p>",
	a: [$setup, ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_title__OR__input_fail = _write_guard($scope0_reason, 0), $wi__input_slow = _write_if($scope0_reason, 3), $wi__input_title = _write_if($scope0_reason, 1), $wi__input_fail = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_title__closures = /* @__PURE__ */ new Set();
	const $input_fail__closures = /* @__PURE__ */ new Set();
	const $input_slow__closures = /* @__PURE__ */ new Set();
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope3_id = _scope_id();
		_await($scope3_id, "a", input.slow, (v) => {
			const $scope5_id = _scope_id();
			_html(`<em>${_text_mark($scope5_id, "a", v, _write_guard($scope0_reason, 3), $scope0_reason, 3)}</em>`);
			_scope($scope5_id, {});
		}, 1, 0, 1, 0, $scope0_reason, 3);
		_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope3_id, "a4", 1);
		$wi__input_slow && _subscribe(_unfilled_if($scope0_reason, 3) && $input_slow__closures, _scope($scope3_id, { _: _scope_with_id($scope0_id) }), _client_guard($scope0_reason, 3) && "a4", 0);
		$wi__input_slow && _resume_branch($scope3_id);
	}, () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_try($scope1_id, "a", () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			_html(`<p>${_text_mark($scope2_id, "a", check(input.title, input.fail), $wg__input_title__OR__input_fail)}</p>`);
			_patch_render($scope2_id, "a0", ((_filled_guard($scope0_reason, 1) ? " ^^d" : "") + (_filled_guard($scope0_reason, 2) ? " ^^e" : "")).slice(1), $scope0_reason, 0);
			_subscribe($wi__input_fail && $input_fail__closures, _subscribe($wi__input_title && $input_title__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), _client_guard($scope0_reason, 1) && "a1", $wg__input_title__OR__input_fail), _client_guard($scope0_reason, 2) && "a2", $wg__input_title__OR__input_fail);
		}, void 0, (err) => {
			const $scope4_reason = _scope_reason();
			const $scope4_id = _scope_id();
			_html(`<p>${_text_mark($scope4_id, "a", err.message, _write_guard($scope4_reason, 0))}</p>`);
			_write_if($scope4_reason, 0) && _scope($scope4_id, {});
		}, 0, "a3");
		_scope($scope1_id, { _: _scope_with_id($scope0_id) });
	}, void 0, "a5");
	_scope($scope0_id, {
		d: input.title,
		e: input.fail,
		g: $wi__input_title && $input_title__closures,
		h: $wi__input_fail && $input_fail__closures,
		i: $wi__input_slow && _unfilled_if($scope0_reason, 3) && $input_slow__closures
	}) || (_filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "xd", input.title, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "a6", "d"), _filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "xe", input.fail, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "a7", "e"));
}, 1);
