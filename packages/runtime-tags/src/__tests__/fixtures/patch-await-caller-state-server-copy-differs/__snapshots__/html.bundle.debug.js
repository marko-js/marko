// tags/echo.marko
const $template$2 = "<span> </span>";
const $walks$2 = "D l";
const $setup$2 = [[]];
_shells({ "__tests__/tags/echo.marko": "__tests__/tags/echo.marko;D ;<span> </span>" });
var echo_default = _template("__tests__/tags/echo.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<span>${_text_mark($scope0_id, "#text/0", input.value.length, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</span>`);
	_scope($scope0_id, {}, "__tests__/tags/echo.marko", 0);
});

// tags/show-await.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[["PatchAwaitBody:#text/0", "__tests__/tags/show-await.marko_1*content"]]];
_shells({
	"__tests__/tags/show-await.marko_1*content": [[
		[],
		[],
		["#childScope/6>", $setup$2]
	], `;${/*@__PURE__*/ ((_w0) => ` D%c%c%c%l%b/${_w0}&`)("D l")};${/*@__PURE__*/ ((_w0) => `<p><!>:<!>:<!>:<!></p><!>${_w0}`)($template$2)}`],
	"__tests__/tags/show-await.marko": [$setup$1, ";b%;<!><!><!>"],
	"__tests__/tags/show-await.marko_2*shell": "__tests__/tags/show-await.marko_2*shell,<em>long</em>"
});
var show_await_default = _template("__tests__/tags/show-await.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_promise = _write_guard($scope0_reason, 1), $cg__input_label = _client_guard($scope0_reason, 2), $wg__input_promise__OR__input_label = _write_guard($scope0_reason, 0), $wg__input_label = _write_guard($scope0_reason, 2), $ui__input_promise__OR__input_label = _unfilled_if($scope0_reason, 0), $wi__input_promise = _write_if($scope0_reason, 1), $wi__input_label = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	_await($scope0_id, "#text/0", input.promise, (x) => {
		const $scope1_id = _scope_id(), $ui__input_label = _unfilled_if($scope0_reason, 2), $fg__input_promise = _filled_guard($scope0_reason, 1);
		$fg__input_promise && $ui__input_label && _patch_write($scope1_id, "PatchMarkedWrite:x", x, !_server_guard($scope0_reason, 1));
		const upper = x.toUpperCase();
		_html(`<p${_attr("title", x, $scope1_id, "#p/0", $scope0_reason, 1)}>${_text_mark($scope1_id, "#text/1", input.label, $wg__input_label, $scope0_reason, 2)}:${_text_mark($scope1_id, "#text/2", x, $wg__input_promise * 2, $scope0_reason, 1)}:${_text_mark($scope1_id, "#text/3", upper, $wg__input_promise * 2, $scope0_reason, 1)}:${_text_mark($scope1_id, "#text/4", input.label + x, $wg__input_promise__OR__input_label * 2, $scope0_reason, 0)}</p>${_el_mark($scope1_id, "#p/0", $wg__input_promise)}`);
		_if(() => {
			if (x.length > 6) {
				const $scope2_id = _scope_id();
				_html("<em>long</em>");
				$wi__input_promise && _scope($scope2_id, {}, "__tests__/tags/show-await.marko", "4:4");
				return 0;
			}
		}, $scope1_id, "#text/5", 1, $wg__input_promise, 1, 0, 0, ["__tests__/tags/show-await.marko_2*shell"], $scope0_reason, 1);
		_set_scope_reason(_updates_from($scope0_reason, 1) << 1);
		const $childScope = _peek_scope_id($scope1_id, "#childScope/6", 0);
		echo_default({ value: x });
		_patch_child_end();
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "__tests__/tags/show-await.marko_1_input_label#0:4/subscribe", $cg__input_label);
		_patch_render($scope1_id, "__tests__/tags/show-await.marko_1_input_label#0:4_x#8/setup", ((_filled_guard($scope0_reason, 2) ? " ^input_label" : "") + ($fg__input_promise ? " x" : "")).slice(1), $scope0_reason, 0);
		_subscribe($ui__input_label && $input_label__closures, _scope($scope1_id, {
			x: $wi__input_label && _unfilled_if($scope0_reason, 0) && x,
			"#childScope/6": _existing_scope($childScope)
		}, "__tests__/tags/show-await.marko", "1:2", { x: "1:8" }), $cg__input_label && "__tests__/tags/show-await.marko_1_input_label#0:4/subscribe", $wg__input_promise__OR__input_label || $wg__input_promise || $wg__input_label);
		$wg__input_promise__OR__input_label || $wg__input_promise || $wg__input_label || _resume_branch($scope1_id);
	}, 1, 0, 1, 0, $scope0_reason, 1);
	_scope($scope0_id, {
		input_label: $wi__input_promise && ($ui__input_promise__OR__input_label || _unfilled_if($scope0_reason, 2)) && input.label,
		"ClosureScopes:input_label/5": $wi__input_label && $ui__input_promise__OR__input_label && $input_label__closures
	}, "__tests__/tags/show-await.marko", 0, { input_label: ["input.label"] }) || _filled_guard($scope0_reason, 2) && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 2));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button class=swap>swap</button>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&b`)("b%c");
const $setup = [
	[],
	["__tests__/template.marko_0"],
	["#childScope/1>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => ` b/${_w0}&b`)("b%c")};${((_w0) => `<button class=swap>swap</button>${_w0}<!>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let p = input.promise;
	_html(`<button class=swap>swap</button>${_el_mark($scope0_id, "#button/0")}`);
	_set_scope_reason(14 | _updates_from($scope0_reason, 1) << 5);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/1", 0);
	show_await_default({
		promise: p,
		label: input.label
	});
	_patch_child_end();
	_script($scope0_id, "__tests__/template.marko_0");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/template.marko_0_p#6/fill", p);
	_scope($scope0_id, { "#childScope/1": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
