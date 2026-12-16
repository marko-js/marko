// template.marko
_shells({
	a4: "a4;D ;<b> </b>",
	a5: [[[["Pa", "a4"]]], ";b%;<!><!><!>"],
	a: "a !a6; cD%c%l%;<a href=/1 class=one>1</a><a href=/3 class=plain>3</a><p><!>|<!></p><!><!>",
	a3: [[[[
		"Ta",
		"a5",
		"",
		"a2"
	]]], ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_slow = _write_if($scope0_reason, 1), $wg__input_slow = _write_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_slow__closures = /* @__PURE__ */ new Set();
	let page = input.page;
	let [save, saving] = _action($scope0_id, "a0");
	_html(`<a href=/1 class=one>1</a>${_el_mark($scope0_id, "a")}<a href=/3 class=plain>3</a><p>${_text_mark($scope0_id, "b", page)}|${_text_mark($scope0_id, "c", saving ? "saving" : "idle", 2, 0, 0)}</p>`);
	_if(() => {
		if (input.slow) {
			const $scope1_id = _scope_id();
			_try($scope1_id, "a", () => {
				_scope_reason();
				const $scope2_id = _scope_id();
				_await($scope2_id, "a", input.slow, (v) => {
					const $scope4_id = _scope_id();
					_html(`<b>${_text_mark($scope4_id, "a", v, $wg__input_slow, $scope0_reason, 1)}</b>`);
					_scope($scope4_id, {});
				}, 1, 0, 0, 0, $scope0_reason, 1);
				_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope2_id, "a1", 1);
				$wi__input_slow && _subscribe(_unfilled_if($scope0_reason, 1) && $input_slow__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), _client_guard($scope0_reason, 1) && "a1", 0);
				$wi__input_slow && _resume_branch($scope2_id);
			}, () => {
				_scope_reason();
				_scope_id();
				_html("wait");
			}, void 0, "a2");
			$wi__input_slow && _scope($scope1_id, { _: _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "d", 1, $wg__input_slow, 1, 0, 0, ["a3"], $scope0_reason, 1);
	_script($scope0_id, "a6");
	_patch_write($scope0_id, "wl", save, 1);
	_patch_let($scope0_id, "a7", page, 1, $scope0_reason, 0);
	_scope($scope0_id, {
		i: page,
		l: save,
		n: $wi__input_slow && _unfilled_if($scope0_reason, 1) && $input_slow__closures
	});
}, 1);
