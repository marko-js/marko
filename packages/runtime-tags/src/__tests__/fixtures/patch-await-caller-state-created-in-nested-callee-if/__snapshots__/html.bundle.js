// tags/show-await.marko
const $template$1 = "<!><!><!>";
const $setup$2 = [[]];
_shells({
	b3: "b3",
	b6: "b6 !b0; D ;<button class=m> </button>",
	b7: [[[[
		"Ta",
		"b6",
		"b3"
	]]], ";b%;<!><!><!>"],
	b: "b;b%;<!><!><!>",
	b5: [[[["Pa", "b7"]]], ";b%;<!><!><!>"]
});
var show_await_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_promise = _client_guard($scope0_reason, 2), $wi__input_promise = _write_if($scope0_reason, 2), $ui__input_show = _unfilled_if($scope0_reason, 1), $fg__input_promise = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_await($scope1_id, "a", input.promise, (x) => {
				const $scope2_id = _scope_id();
				const $await_content__x__closures = /* @__PURE__ */ new Set();
				_try($scope2_id, "a", () => {
					_scope_reason();
					const $scope3_id = _scope_id();
					let m = x;
					_html(`<button class=m>${_text_mark($scope3_id, "b", m)}</button>${_el_mark($scope3_id, "a")}`);
					_script($scope3_id, "b0");
					_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope3_id, "b1", $cg__input_promise);
					_filled_guard($scope0_reason, 2) && _patch_let($scope3_id, "b2", m);
					_subscribe(_unfilled_if($scope0_reason, 2) && $await_content__x__closures, _scope($scope3_id, {
						c: m,
						_: $wi__input_promise && _scope_with_id($scope2_id)
					}), $cg__input_promise && "b1");
				}, void 0, (err) => {
					_scope_reason();
					const $scope4_id = _scope_id();
					_html(_text_mark($scope4_id, "a", err.message, 2, 4, 0));
					_scope($scope4_id, {});
				}, 0, "b3");
				$wi__input_promise && _scope($scope2_id, { g: (_unfilled_if($scope0_reason, 2) || _unfilled_if($scope0_reason, 1)) && $await_content__x__closures });
			}, 1, 0, 0, 0, $scope0_reason, 2);
			$cg__input_promise && _patch_render($scope1_id, "b4");
			_write_if($scope0_reason, 0) && _scope($scope1_id, { _: $wi__input_promise && _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["b5"], $scope0_reason, 1);
	$fg__input_promise && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "b4", "e");
	_scope($scope0_id, { e: _write_if($scope0_reason, 1) && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.promise }) || $fg__input_promise && $ui__input_show && _patch_write($scope0_id, "xe", input.promise, !_server_guard($scope0_reason, 2));
});

// tags/show-outer.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $setup$1 = [
	[],
	[],
	["a>", $setup$2]
];
_shells({ c: [$setup$1, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<!>${_w0}<!>`)($template$1)}`] });
var show_outer_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1 | _updates_from($scope0_reason, 2) << 3 | _updates_from($scope0_reason, 1) << 5);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	show_await_default({
		promise: input.promise,
		show: input.show
	});
	_patch_child_end();
	_scope($scope0_id, { a: _existing_scope($childScope) });
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `b/${_w0}&b`)($walks)};${((_w0) => `<!>${_w0}<!>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let p = input.promise;
	_set_scope_reason(14 | _updates_from($scope0_reason, 1) << 5);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	show_outer_default({
		promise: p,
		show: input.show
	});
	_patch_child_end();
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "a0", p);
	_scope($scope0_id, { a: _existing_scope($childScope) });
}, 1);
