// tags/show-await.marko
const $template = "<!><!><!>";
const $setup = [[["Pa", "b6"]]];
_shells({
	b3: "b3;D ;<u> </u>",
	b4: "b4;D ;<b> </b>",
	b1: "b1",
	b5: [[[["Pa", "b4"]]], ";b%;<!><!><!>"],
	b6: [[[[
		"Tb",
		"b5",
		"b1"
	], ["Pc", "b3"]]], ";D l%b%;<p> </p><!><!><!>"],
	b: [$setup, ";b%;<!><!><!>"]
});
var show_await_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_inner = _write_if($scope0_reason, 2), $wg__input_promise = _write_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_inner__closures = /* @__PURE__ */ new Set();
	const $input_slow__closures = /* @__PURE__ */ new Set();
	_await($scope0_id, "a", input.promise, (x) => {
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "a", x, $wg__input_promise, $scope0_reason, 1)}</p>`);
		_try($scope1_id, "b", () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			_await($scope2_id, "a", input.inner, (y) => {
				const $scope4_id = _scope_id();
				_html(`<b>${_text_mark($scope4_id, "a", y, _write_guard($scope0_reason, 2), $scope0_reason, 2)}</b>`);
				_scope($scope4_id, {});
			}, 1, 0, 1, 0, $scope0_reason, 2);
			_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "b0", 1);
			$wi__input_inner && _subscribe(_unfilled_if($scope0_reason, 2) && $input_inner__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), _client_guard($scope0_reason, 2) && "b0", 0);
			$wi__input_inner && _resume_branch($scope2_id);
		}, void 0, () => {
			_scope_reason();
			_scope_id();
			_html("<i>caught</i>");
		}, 0, "b1");
		_await($scope1_id, "c", input.slow, (z) => {
			const $scope5_id = _scope_id();
			_html(`<u>${_text_mark($scope5_id, "a", z, _write_guard($scope0_reason, 3), $scope0_reason, 3)}</u>`);
			_scope($scope5_id, {});
		}, 1, 0, 1, 0, $scope0_reason, 3);
		_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope1_id, "b2", 1);
		_subscribe(_unfilled_if($scope0_reason, 3) && $input_slow__closures, _scope($scope1_id, {}), _client_guard($scope0_reason, 3) && "b2", $wg__input_promise);
		$wg__input_promise || _resume_branch($scope1_id);
	}, 1, 0, 1, 0, $scope0_reason, 1);
	_scope($scope0_id, {
		g: $wi__input_inner && _unfilled_if($scope0_reason, 2) && $input_inner__closures,
		h: _write_if($scope0_reason, 3) && _unfilled_if($scope0_reason, 3) && $input_slow__closures
	});
});

// template.marko
_shells({
	a: "a !a2; b b%;<button class=open>pend</button><button class=settle>settle</button><!><!>",
	a1: [[
		["a6", "a7"],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c")};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_show = _write_if($scope0_reason, 2), $ui__input_show = _unfilled_if($scope0_reason, 2), $fg__input_slow = _filled_guard($scope0_reason, 3);
	const $scope0_id = _scope_id();
	let p = input.promise;
	let q = input.inner;
	let resolve = void 0;
	_html(`<button class=open>pend</button>${_el_mark($scope0_id, "a")}<button${_attr("disabled", true)} class=settle>settle</button>${_el_mark($scope0_id, "b")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(46 | _updates_from($scope0_reason, 3) << 7);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			show_await_default({
				promise: p,
				inner: q,
				slow: input.slow
			});
			_patch_child_end();
			_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "a0");
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "c", 1, _write_guard($scope0_reason, 2), 1, 0, 0, ["a1"], $scope0_reason, 2);
	_script($scope0_id, "a2");
	$fg__input_slow && _client_guard($scope0_reason, 2) && _patch_render($scope0_id, "a0", "i");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "a3", p);
	_filled_guard($scope0_reason, 1) && _patch_let($scope0_id, "a4", q);
	_patch_let($scope0_id, "a5", resolve);
	_scope($scope0_id, {
		i: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 3)) && input.slow,
		j: $wi__input_show && p,
		k: $wi__input_show && q,
		l: resolve
	}) || $fg__input_slow && $ui__input_show && _patch_write($scope0_id, "xi", input.slow, !_server_guard($scope0_reason, 3));
}, 1);
