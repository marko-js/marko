// tags/show-await.marko
const $template$1 = "<!><!><!>";
const $setup$2 = [[["Pa", "b5"]]];
_shells({
	b3: "b3",
	b4: "b4 !b0; D ;<button class=m> </button>",
	b5: [[[[
		"Ta",
		"b4",
		"b3"
	]]], ";b%;<!><!><!>"],
	b: [$setup$2, ";b%;<!><!><!>"]
});
var show_await_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_promise = _client_guard($scope0_reason, 0), $wi__input_promise = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_await($scope0_id, "a", input.promise, (x) => {
		const $scope1_id = _scope_id();
		const $await_content__x__closures = /* @__PURE__ */ new Set();
		_try($scope1_id, "a", () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			let m = x;
			_html(`<button class=m>${_text_mark($scope2_id, "b", m)}</button>${_el_mark($scope2_id, "a")}`);
			_script($scope2_id, "b0");
			_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope2_id, "b1", $cg__input_promise);
			_filled_guard($scope0_reason, 0) && _patch_let($scope2_id, "b2", m);
			_subscribe(_unfilled_if($scope0_reason, 0) && $await_content__x__closures, _scope($scope2_id, {
				c: m,
				_: $wi__input_promise && _scope_with_id($scope1_id)
			}), $cg__input_promise && "b1");
		}, void 0, (err) => {
			_scope_reason();
			const $scope3_id = _scope_id();
			_html(_text_mark($scope3_id, "a", err.message, 2, 4, 0));
			_scope($scope3_id, {});
		}, 0, "b3");
		$wi__input_promise && _scope($scope1_id, { d: _unfilled_if($scope0_reason, 0) && $await_content__x__closures });
	}, 1, 0, 1, 0, $scope0_reason, 0);
});

// tags/show-outer.marko
const $template = "<!><!><!>";
const $setup$1 = [[]];
_shells({
	c: "c;b%;<!><!><!>",
	c1: [[
		[],
		[],
		["a>", $setup$2]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c")};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1)}`]
});
var show_outer_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 0), $fg__input_promise = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 1) << 1);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			show_await_default({ promise: input.promise });
			_patch_child_end();
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "c0");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["c1"], $scope0_reason, 0);
	$fg__input_promise && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "c0", "e");
	_scope($scope0_id, { e: _write_if($scope0_reason, 0) && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.promise }) || $fg__input_promise && $ui__input_show && _patch_write($scope0_id, "xe", input.promise, !_server_guard($scope0_reason, 1));
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<!>${_w0}<!>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let p = input.promise;
	_set_scope_reason(8 | _updates_from($scope0_reason, 1) << 1);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	show_outer_default({
		promise: p,
		show: input.show
	});
	_patch_child_end();
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "a0", p);
	_scope($scope0_id, { a: _existing_scope($childScope) });
}, 1);
