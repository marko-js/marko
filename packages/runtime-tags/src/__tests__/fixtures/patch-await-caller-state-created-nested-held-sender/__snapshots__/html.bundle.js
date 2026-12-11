// tags/show-await.marko
const $template = "<!><!><!>";
const $setup = [[["Pa", "b8"]]];
_shells({
	b5: "b5;D ;<i> </i>",
	b1: "b1",
	b6: [[[["Pa", "b5"]]], ";b%;<!><!><!>"],
	b7: [[[[
		"Tc",
		"b6",
		"b1"
	]]], ";D%c%l%;<b><!>:<!></b><!><!>"],
	b8: [[[["Pc", "b7"]]], ";D%c%l%;<p><!>:<!></p><!><!>"],
	b: [$setup, ";b%;<!><!><!>"]
});
var show_await_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_label = _write_guard($scope0_reason, 3), $wi__input_deep = _write_if($scope0_reason, 5), $cg__input_label = _client_guard($scope0_reason, 3), $wg__input_inner = _write_guard($scope0_reason, 4), $wg__input_promise = _write_guard($scope0_reason, 2), $wi__input_label = _write_if($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const $input_deep__closures = /* @__PURE__ */ new Set();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $input_inner__closures = /* @__PURE__ */ new Set();
	_await($scope0_id, "a", input.promise, (x) => {
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "a", input.label, $wg__input_label, $scope0_reason, 3)}:${_text_mark($scope1_id, "b", x, $wg__input_promise * 2, $scope0_reason, 2)}</p>`);
		_await($scope1_id, "c", input.inner, (y) => {
			const $scope2_id = _scope_id();
			_html(`<b>${_text_mark($scope2_id, "a", input.label, $wg__input_label, $scope0_reason, 3)}:${_text_mark($scope2_id, "b", y, $wg__input_inner * 2, $scope0_reason, 4)}</b>`);
			_try($scope2_id, "c", () => {
				_scope_reason();
				const $scope3_id = _scope_id();
				_await($scope3_id, "a", input.deep, (z) => {
					const $scope5_id = _scope_id();
					_html(`<i>${_text_mark($scope5_id, "a", z, _write_guard($scope0_reason, 5), $scope0_reason, 5)}</i>`);
					_scope($scope5_id, {});
				}, 1, 0, 1, 0, $scope0_reason, 5);
				_unfilled_if($scope0_reason, 5) && _patch_subscribe($scope3_id, "b0", 1);
				$wi__input_deep && _subscribe(_unfilled_if($scope0_reason, 5) && $input_deep__closures, _scope($scope3_id, { _: _scope_with_id($scope2_id) }), _client_guard($scope0_reason, 5) && "b0", 0);
				$wi__input_deep && _resume_branch($scope3_id);
			}, void 0, () => {
				_scope_reason();
				_scope_id();
				_html("<u>caught</u>");
			}, 0, "b1");
			_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope2_id, "b2", $cg__input_label);
			_subscribe(_unfilled_if($scope0_reason, 3) && $input_label__closures, _scope($scope2_id, { Ch: $wi__input_label && 1 }), $cg__input_label && "b2", $wg__input_label || $wg__input_inner);
			$wg__input_label || $wg__input_inner || _resume_branch($scope2_id);
		}, 1, 0, 1, 0, $scope0_reason, 4);
		_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope1_id, "b3", $cg__input_label);
		_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope1_id, "b4", 1);
		_subscribe(_unfilled_if($scope0_reason, 4) && $input_inner__closures, _subscribe(_unfilled_if($scope0_reason, 3) && $input_label__closures, _scope($scope1_id, {}), $cg__input_label && "b3", $wg__input_promise || $wg__input_label), _client_guard($scope0_reason, 4) && "b4", $wg__input_promise || $wg__input_label);
		$wg__input_promise || $wg__input_label || _resume_branch($scope1_id);
	}, 1, 0, 1, 0, $scope0_reason, 2);
	_scope($scope0_id, {
		j: $wi__input_deep && _unfilled_if($scope0_reason, 5) && $input_deep__closures,
		h: $wi__input_label && _unfilled_if($scope0_reason, 3) && $input_label__closures,
		i: _write_if($scope0_reason, 4) && _unfilled_if($scope0_reason, 4) && $input_inner__closures
	});
});

// template.marko
_shells({
	a: "a !a2; b b b%;<button class=open>pend</button><button class=settle-p>settle p</button><button class=settle-q>settle q</button><!><!>",
	a1: [[
		[
			"a8",
			"a9",
			"a10"
		],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c")};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_show = _write_if($scope0_reason, 3), $ui__input_show = _unfilled_if($scope0_reason, 3), $fg__input_label = _filled_guard($scope0_reason, 4);
	const $scope0_id = _scope_id();
	let p = input.promise;
	let q = input.inner;
	let d = input.deep;
	let resolveP = void 0;
	let resolveQ = void 0;
	_html(`<button class=open>pend</button>${_el_mark($scope0_id, "a")}<button class=settle-p>settle p</button>${_el_mark($scope0_id, "b")}<button class=settle-q>settle q</button>${_el_mark($scope0_id, "c")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(2622 | _updates_from($scope0_reason, 4) << 7);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			show_await_default({
				promise: p,
				inner: q,
				deep: d,
				label: input.label
			});
			_patch_child_end();
			_client_guard($scope0_reason, 4) && _patch_render($scope1_id, "a0");
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "d", 1, _write_guard($scope0_reason, 3), 1, 0, 0, ["a1"], $scope0_reason, 3);
	_script($scope0_id, "a2");
	$fg__input_label && _client_guard($scope0_reason, 3) && _patch_render($scope0_id, "a0", "k");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "a3", p);
	_filled_guard($scope0_reason, 1) && _patch_let($scope0_id, "a4", q);
	_filled_guard($scope0_reason, 2) && _patch_let($scope0_id, "a5", d);
	_patch_let($scope0_id, "a6", resolveP);
	_patch_let($scope0_id, "a7", resolveQ);
	_scope($scope0_id, {
		k: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 4)) && input.label,
		l: $wi__input_show && p,
		m: $wi__input_show && q,
		n: $wi__input_show && d,
		o: resolveP,
		p: resolveQ
	}) || $fg__input_label && $ui__input_show && _patch_write($scope0_id, "xk", input.label, !_server_guard($scope0_reason, 4));
}, 1);
