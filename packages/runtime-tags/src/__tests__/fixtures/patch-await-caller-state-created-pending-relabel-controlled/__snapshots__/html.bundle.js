// tags/show-await.marko
const $template = "<!><!><!>";
const $setup = [[["Pa", "b2"]]];
_shells({
	b2: "b2; b bD ;<input class=v><input type=checkbox class=c><p> </p>",
	b: [$setup, ";b%;<!><!><!>"]
});
var show_await_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 2), $wg__input_promise = _write_guard($scope0_reason, 1), $wg__input_label = _write_guard($scope0_reason, 2), $wg__input_on = _write_guard($scope0_reason, 3), $cg__input_on = _client_guard($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $input_on__closures = /* @__PURE__ */ new Set();
	_await($scope0_id, "a", input.promise, (x) => {
		const $scope1_id = _scope_id();
		_html(`<input${_attr_input_value($scope1_id, "a", input.label, 0, 1, $scope0_reason, 2)} class=v>${_el_mark($scope1_id, "a", $wg__input_label)}<input${_attr_input_checked($scope1_id, "b", input.on, 0, 1, $scope0_reason, 3)} type=checkbox class=c>${_el_mark($scope1_id, "b", $wg__input_on)}<p>${_text_mark($scope1_id, "c", x, $wg__input_promise, $scope0_reason, 1)}</p>`);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "b0", $cg__input_label);
		_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope1_id, "b1", $cg__input_on);
		_subscribe(_unfilled_if($scope0_reason, 3) && $input_on__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _scope($scope1_id, {}), $cg__input_label && "b0", $wg__input_promise || $wg__input_label || $wg__input_on), $cg__input_on && "b1", $wg__input_promise || $wg__input_label || $wg__input_on);
		$wg__input_promise || $wg__input_label || $wg__input_on || _resume_branch($scope1_id);
	}, 1, 0, 1, 0, $scope0_reason, 1);
	_scope($scope0_id, {
		g: _write_if($scope0_reason, 2) && _unfilled_if($scope0_reason, 2) && $input_label__closures,
		h: _write_if($scope0_reason, 3) && _unfilled_if($scope0_reason, 3) && $input_on__closures
	});
});

// template.marko
_shells({
	a: "a !a3; b b%;<button class=open>pend</button><button class=settle>settle</button><!><!>",
	a2: [[
		["a6"],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c")};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 2), $wi__input_show = _write_if($scope0_reason, 2), $fg__input_label = _filled_guard($scope0_reason, 3), $fg__input_on = _filled_guard($scope0_reason, 4), $cg__input_show = _client_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let p = input.promise;
	let resolve = void 0;
	_html(`<button class=open>pend</button>${_el_mark($scope0_id, "a")}<button${_attr("disabled", true)} class=settle>settle</button>${_el_mark($scope0_id, "b")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(8 | (_updates_from($scope0_reason, 0) << 1 | _updates_from($scope0_reason, 3) << 5 | _updates_from($scope0_reason, 4) << 7));
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			show_await_default({
				promise: p,
				label: input.label,
				on: input.on
			});
			_patch_child_end();
			_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "a0");
			_client_guard($scope0_reason, 4) && _patch_render($scope1_id, "a1");
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "c", 1, _write_guard($scope0_reason, 2), 1, 0, 0, ["a2"], $scope0_reason, 2);
	_script($scope0_id, "a3");
	$fg__input_label && $cg__input_show && _patch_render($scope0_id, "a0", "h");
	$fg__input_on && $cg__input_show && _patch_render($scope0_id, "a1", "i");
	_filled_guard($scope0_reason, 1) && _patch_let($scope0_id, "a4", p);
	_patch_let($scope0_id, "a5", resolve);
	_scope($scope0_id, {
		h: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 3)) && input.label,
		i: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 4)) && input.on,
		j: $wi__input_show && p,
		k: resolve
	}) || ($fg__input_label && $ui__input_show && _patch_write($scope0_id, "xh", input.label, !_server_guard($scope0_reason, 3)), $fg__input_on && $ui__input_show && _patch_write($scope0_id, "xi", input.on, !_server_guard($scope0_reason, 4)));
}, 1);
