// tags/show-await.marko
const $template = "<!><!><!>";
const $setup = [[["Pa", "b4"]]];
_shells({
	b4: "b4;b%;<!><!><!>",
	b: [$setup, ";b%;<!><!><!>"],
	b3: "b3 !b0; D ;<button class=m> </button>"
});
var show_await_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_items = _client_guard($scope0_reason, 2), $wi__input_items = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_items__closures = /* @__PURE__ */ new Set();
	_await($scope0_id, "a", input.promise, (x) => {
		const $scope1_id = _scope_id(), $ui__input_items = _unfilled_if($scope0_reason, 2), $fg__input_promise = _filled_guard($scope0_reason, 1);
		$fg__input_promise && $ui__input_items && _patch_write($scope1_id, "xc", x, !_server_guard($scope0_reason, 1));
		_for_of(input.items, (item) => {
			const $scope2_id = _scope_id(), $fg__input_items = _filled_guard($scope0_reason, 2);
			$fg__input_items && _unfilled_if($scope0_reason, 1) && _patch_write($scope2_id, "xd", item, !_server_guard($scope0_reason, 2));
			let m = x + item;
			_html(`<button class=m>${_text_mark($scope2_id, "b", m)}</button>${_el_mark($scope2_id, "a")}`);
			_script($scope2_id, "b0");
			_patch_render($scope2_id, "b1", ((_filled_guard($scope0_reason, 1) ? " ^c" : "") + ($fg__input_items ? " d" : "")).slice(1), $scope0_reason, 0);
			_filled_guard($scope0_reason, 0) && _patch_let($scope2_id, "b2", m);
			_scope($scope2_id, {
				d: _write_if($scope0_reason, 1) && _unfilled_if($scope0_reason, 0) && item,
				f: m,
				_: _write_if($scope0_reason, 0) && _scope_with_id($scope1_id)
			});
		}, 0, $scope1_id, "a", 1, 1, 1, 0, 0, "b3", $scope0_reason, 2);
		$fg__input_promise && $cg__input_items && _patch_render($scope1_id, "b5", "c");
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "b6", $cg__input_items);
		_subscribe($ui__input_items && $input_items__closures, _scope($scope1_id, { c: $wi__input_items && _unfilled_if($scope0_reason, 0) && x }), $cg__input_items && "b6");
	}, 1, 0, 1, 0, $scope0_reason, 1);
	_scope($scope0_id, { f: $wi__input_items && _unfilled_if($scope0_reason, 2) && $input_items__closures });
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
	const $scope0_reason = _scope_reason(), $wi__input_show = _write_if($scope0_reason, 1), $ui__input_show = _unfilled_if($scope0_reason, 1), $fg__input_items = _filled_guard($scope0_reason, 2);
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
				items: input.items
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
	$fg__input_items && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "a0", "h");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "a3", p);
	_patch_let($scope0_id, "a4", resolve);
	_scope($scope0_id, {
		h: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.items,
		i: $wi__input_show && p,
		j: resolve
	}) || $fg__input_items && $ui__input_show && _patch_write($scope0_id, "xh", input.items, !_server_guard($scope0_reason, 2));
}, 1);
