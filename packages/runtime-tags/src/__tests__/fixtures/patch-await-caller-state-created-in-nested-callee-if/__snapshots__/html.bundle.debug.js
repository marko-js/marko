// tags/show-await.marko
const $template$2 = "<!><!><!>";
const $walks$2 = "b%c";
const $setup$2 = [[]];
_shells({
	"__tests__/tags/show-await.marko_4*content": "__tests__/tags/show-await.marko_4*content",
	"__tests__/tags/show-await.marko_3*content": "__tests__/tags/show-await.marko_3*content !__tests__/tags/show-await.marko_3; D ;<button class=m> </button>",
	"__tests__/tags/show-await.marko_2*content": [[[[
		"PatchTryBody:#text/0",
		"__tests__/tags/show-await.marko_3*content",
		"__tests__/tags/show-await.marko_4*content"
	]]], ";b%;<!><!><!>"],
	"__tests__/tags/show-await.marko": "__tests__/tags/show-await.marko;b%;<!><!><!>",
	"__tests__/tags/show-await.marko_1*shell": [[[["PatchAwaitBody:#text/0", "__tests__/tags/show-await.marko_2*content"]]], ";b%;<!><!><!>"]
});
var show_await_default = _template("__tests__/tags/show-await.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_promise = _client_guard($scope0_reason, 2), $wi__input_promise = _write_if($scope0_reason, 2), $ui__input_show = _unfilled_if($scope0_reason, 1), $fg__input_promise = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_await($scope1_id, "#text/0", input.promise, (x) => {
				const $scope2_id = _scope_id();
				const $await_content__x__closures = new Set();
				_try($scope2_id, "#text/0", () => {
					const $scope3_reason = _scope_reason();
					const $scope3_id = _scope_id();
					let m = x;
					_html(`<button class=m>${_text_mark($scope3_id, "#text/1", m)}</button>${_el_mark($scope3_id, "#button/0")}`);
					_script($scope3_id, "__tests__/tags/show-await.marko_3");
					_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope3_id, "__tests__/tags/show-await.marko_3_x#2:2/subscribe", $cg__input_promise);
					_filled_guard($scope0_reason, 2) && _patch_let($scope3_id, "__tests__/tags/show-await.marko_3_m#2/fill", m);
					_subscribe(_unfilled_if($scope0_reason, 2) && $await_content__x__closures, _scope($scope3_id, {
						m,
						_: $wi__input_promise && _scope_with_id($scope2_id)
					}, "__tests__/tags/show-await.marko", "3:6", { m: "4:12" }), $cg__input_promise && "__tests__/tags/show-await.marko_3_x#2:2/subscribe");
				}, void 0, (err) => {
					const $scope4_reason = _scope_reason();
					const $scope4_id = _scope_id();
					_html(_text_mark($scope4_id, "#text/0", err.message, 2, 4, 0));
					_scope($scope4_id, {}, "__tests__/tags/show-await.marko", "6:8");
				}, 0, "__tests__/tags/show-await.marko_4*content");
				$wi__input_promise && _scope($scope2_id, { "ClosureScopes:x/6": (_unfilled_if($scope0_reason, 2) || _unfilled_if($scope0_reason, 1)) && $await_content__x__closures }, "__tests__/tags/show-await.marko", "2:4");
			}, 1, 0, 0, 0, $scope0_reason, 2);
			$cg__input_promise && _patch_render($scope1_id, "__tests__/tags/show-await.marko_1_input_promise#0:4/setup");
			_write_if($scope0_reason, 0) && _scope($scope1_id, { _: $wi__input_promise && _scope_with_id($scope0_id) }, "__tests__/tags/show-await.marko", "1:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/tags/show-await.marko_1*shell"], $scope0_reason, 1);
	$fg__input_promise && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "__tests__/tags/show-await.marko_1_input_promise#0:4/setup", "input_promise");
	_scope($scope0_id, { input_promise: _write_if($scope0_reason, 1) && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.promise }, "__tests__/tags/show-await.marko", 0, { input_promise: ["input.promise"] }) || $fg__input_promise && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_promise", input.promise, !_server_guard($scope0_reason, 2));
});

// tags/show-outer.marko
const $template$1 = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$2);
const $walks$1 = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $setup$1 = [
	[],
	[],
	["#childScope/0>", $setup$2]
];
_shells({ "__tests__/tags/show-outer.marko": [$setup$1, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<!>${_w0}<!>`)($template$2)}`] });
var show_outer_default = _template("__tests__/tags/show-outer.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1 | _updates_from($scope0_reason, 2) << 3 | _updates_from($scope0_reason, 1) << 5);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	show_await_default({
		promise: input.promise,
		show: input.show
	});
	_patch_child_end();
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/tags/show-outer.marko", 0);
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($walks$1);
const $setup = [
	[],
	[],
	["#childScope/0>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `b/${_w0}&b`)($walks$1)};${((_w0) => `<!>${_w0}<!>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let p = input.promise;
	_set_scope_reason(14 | _updates_from($scope0_reason, 1) << 5);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	show_outer_default({
		promise: p,
		show: input.show
	});
	_patch_child_end();
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/template.marko_0_p#5/fill", p);
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
