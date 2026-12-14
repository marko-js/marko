// tags/show-await.marko
const $template = "<!><!><!>";
const $setup = [[["Pa", "b4"]]];
_shells({
	b4: "b4;b%bD ;<!><!><p> </p>",
	b: [$setup, ";b%;<!><!><!>"],
	b3: "b3 !b0; D ;<button class=m> </button>"
});
var show_await_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_flag = _client_guard($scope0_reason, 1), $wg__input_promise = _write_guard($scope0_reason, 0), $wg__input_flag = _write_guard($scope0_reason, 1), $wi__input_flag = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_flag__closures = /* @__PURE__ */ new Set();
	_await($scope0_id, "a", input.promise, (x) => {
		const $scope1_id = _scope_id(), $ui__input_flag = _unfilled_if($scope0_reason, 1), $fg__input_promise = _filled_guard($scope0_reason, 0);
		$fg__input_promise && $ui__input_flag && _patch_write($scope1_id, "xd", x, !_server_guard($scope0_reason, 0));
		_if(() => {
			if (input.flag) {
				const $scope2_id = _scope_id();
				let m = x;
				_html(`<button class=m>${_text_mark($scope2_id, "b", m)}</button>${_el_mark($scope2_id, "a")}`);
				_script($scope2_id, "b0");
				_client_guard($scope0_reason, 0) && _patch_render($scope2_id, "b1");
				_filled_guard($scope0_reason, 0) && _patch_let($scope2_id, "b2", m);
				_scope($scope2_id, {
					c: m,
					_: _write_if($scope0_reason, 0) && _scope_with_id($scope1_id)
				});
				return 0;
			}
		}, $scope1_id, "a", 1, $wg__input_flag, 1, 0, 0, ["b3"], $scope0_reason, 1);
		_html(`<p>${_text_mark($scope1_id, "b", x, $wg__input_promise, $scope0_reason, 0)}</p>`);
		$fg__input_promise && $cg__input_flag && _patch_render($scope1_id, "b1", "d");
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "b5", $cg__input_flag);
		_subscribe($ui__input_flag && $input_flag__closures, _scope($scope1_id, { d: $wi__input_flag && ($ui__input_flag || _unfilled_if($scope0_reason, 0)) && x }), $cg__input_flag && "b5", $wg__input_promise || $wg__input_flag);
		$wg__input_promise || $wg__input_flag || _resume_branch($scope1_id);
	}, 1, 0, 1, 0, $scope0_reason, 0);
	_scope($scope0_id, { f: $wi__input_flag && _unfilled_if($scope0_reason, 1) && $input_flag__closures });
});

// template.marko
_shells({
	a: "a !a2; b b%;<button class=open>pend</button><button class=settle>settle</button><!><!>",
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
	_html(`<button class=open>pend</button>${_el_mark($scope0_id, "a")}<button${_attr("disabled", true)} class=settle>settle</button>${_el_mark($scope0_id, "b")}`);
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
