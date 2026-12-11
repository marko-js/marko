// tags/show-await.marko
const $template = "<!><!><!>";
const $setup = [[["Pa", "b7"]]];
_shells({
	b6: "b6 !b0; D%c%c%;<button class=inc><!>:<!>:<!></button>",
	b7: [[[["Pb", "b6"]]], ";D l%;<p> </p><!><!>"],
	b: [$setup, ";b%;<!><!><!>"]
});
var show_await_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_promise = _write_guard($scope0_reason, 1), $cg__input_label = _client_guard($scope0_reason, 2), $cg__input_promise = _client_guard($scope0_reason, 1), $wi__input_label = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	_await($scope0_id, "a", input.promise, (x) => {
		const $scope1_id = _scope_id();
		const $await_content__x__closures = /* @__PURE__ */ new Set();
		let q = input.label;
		_html(`<p>${_text_mark($scope1_id, "a", x, $wg__input_promise, $scope0_reason, 1)}</p>`);
		_await($scope1_id, "b", q, (y) => {
			const $scope2_id = _scope_id();
			let m = input.label;
			_html(`<button class=inc>${_text_mark($scope2_id, "b", m)}:${_text_mark($scope2_id, "c", y, 2)}:${_text_mark($scope2_id, "d", x, $wg__input_promise * 2, $scope0_reason, 1)}</button>${_el_mark($scope2_id, "a")}`);
			_script($scope2_id, "b0");
			_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "b1", $cg__input_label);
			_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope2_id, "b2", $cg__input_promise);
			_filled_guard($scope0_reason, 2) && _patch_let($scope2_id, "b3", m);
			_subscribe(_unfilled_if($scope0_reason, 1) && $await_content__x__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _scope($scope2_id, {
				g: m,
				Cf: $wi__input_label && 1
			}), $cg__input_label && "b1"), $cg__input_promise && "b2");
		}, 1, 1, 1);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "b4", $cg__input_label);
		_filled_guard($scope0_reason, 2) && _patch_let($scope1_id, "b5", q);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _scope($scope1_id, { g: _write_if($scope0_reason, 1) && _unfilled_if($scope0_reason, 1) && $await_content__x__closures }), $cg__input_label && "b4", $wg__input_promise);
		$wg__input_promise || _resume_branch($scope1_id);
	}, 1, 0, 1, 0, $scope0_reason, 1);
	_scope($scope0_id, { f: $wi__input_label && _unfilled_if($scope0_reason, 2) && $input_label__closures });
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
	const $scope0_reason = _scope_reason(), $wi__input_show = _write_if($scope0_reason, 1), $ui__input_show = _unfilled_if($scope0_reason, 1), $fg__input_label = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let p = input.promise;
	let resolve = void 0;
	_html(`<button class=open>pend</button>${_el_mark($scope0_id, "a")}<button${_attr("disabled", true)} class=settle>settle</button>${_el_mark($scope0_id, "b")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(14 | _updates_from($scope0_reason, 2) << 5);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			show_await_default({
				promise: p,
				label: input.label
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
	$fg__input_label && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "a0", "h");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "a3", p);
	_patch_let($scope0_id, "a4", resolve);
	_scope($scope0_id, {
		h: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.label,
		i: $wi__input_show && p,
		j: resolve
	}) || $fg__input_label && $ui__input_show && _patch_write($scope0_id, "xh", input.label, !_server_guard($scope0_reason, 2));
}, 1);
