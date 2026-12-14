// tags/show-await.marko
const $template = "<!><!><!>";
const $setup = [[["Pa", "b3"]]];
_shells({
	b3: "b3;b%bD ;<!><!><p> </p>",
	b: [$setup, ";b%;<!><!><!>"],
	b2: "b2,<b>branch</b>"
});
var show_await_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_flag = _client_guard($scope0_reason, 1), $wg__input_promise = _write_guard($scope0_reason, 0), $wg__input_flag = _write_guard($scope0_reason, 1), $wi__input_flag = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_flag__closures = /* @__PURE__ */ new Set();
	_await($scope0_id, "a", input.promise, (x) => {
		const $scope1_id = _scope_id();
		_if(() => {
			if (input.flag) {
				const $scope2_id = _scope_id();
				_html("<b>branch</b>");
				_script($scope2_id, "b0", 0, _filled_guard($scope0_reason, 1));
				_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope2_id, "b1", $cg__input_flag);
				_subscribe(_unfilled_if($scope0_reason, 1) && $input_flag__closures, _scope($scope2_id, {
					_: _scope_with_id($scope1_id),
					Cf: $wi__input_flag && 1
				}), $cg__input_flag && "b1", 0);
				_resume_branch($scope2_id);
				return 0;
			}
		}, $scope1_id, "a", 1, $wg__input_flag, 1, 0, 0, ["b2"], $scope0_reason, 1);
		_html(`<p>${_text_mark($scope1_id, "b", x, $wg__input_promise, $scope0_reason, 0)}</p>`);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "b4", $cg__input_flag);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_flag__closures, _scope($scope1_id, {}), $cg__input_flag && "b4", $wg__input_promise || $wg__input_flag);
		$wg__input_promise || $wg__input_flag || _resume_branch($scope1_id);
	}, 1, 0, 1, 0, $scope0_reason, 0);
	_scope($scope0_id, {
		e: input.flag,
		f: $wi__input_flag && $input_flag__closures
	}) || _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "xe", input.flag, !_server_guard($scope0_reason, 1));
});

// template.marko
_shells({
	a: "a !a2; b c%;<button class=open>pend</button><button class=settle>settle</button><output></output><!><!>",
	a1: [[
		["a5"],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c")};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_show = _write_if($scope0_reason, 1), $ui__input_show = _unfilled_if($scope0_reason, 1), $fg__input_flag = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let p = input.promise;
	let resolve = void 0;
	_html(`<button class=open>pend</button>${_el_mark($scope0_id, "a")}<button${_attr("disabled", true)} class=settle>settle</button>${_el_mark($scope0_id, "b")}<output></output>`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(2 | _updates_from($scope0_reason, 2) << 3);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			show_await_default({
				promise: p,
				flag: input.flag
			});
			_patch_child_end();
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "a0");
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "c", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["a1"], $scope0_reason, 1);
	_script($scope0_id, "a2");
	$fg__input_flag && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "a0", "h");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "a3", p);
	_patch_let($scope0_id, "a4", resolve);
	_scope($scope0_id, {
		h: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.flag,
		i: $wi__input_show && p,
		j: resolve
	}) || $fg__input_flag && $ui__input_show && _patch_write($scope0_id, "xh", input.flag, !_server_guard($scope0_reason, 2));
}, 1);
