// tags/show-await.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
function clientOnly() {
	throw new Error("client only");
}
const $setup$1 = [[["PatchAwaitBody:#text/0", "__tests__/tags/show-await.marko_1*content"]]];
_shells({
	"__tests__/tags/show-await.marko_3*content": "__tests__/tags/show-await.marko_3*content",
	"__tests__/tags/show-await.marko_2*content": "__tests__/tags/show-await.marko_2*content __tests__/tags/show-await.marko_2_n#1:6/subscribe!__tests__/tags/show-await.marko_2;D ;<span> </span>",
	"__tests__/tags/show-await.marko_1*content": [[[[
		"PatchTryBody:#text/3",
		"__tests__/tags/show-await.marko_2*content",
		"__tests__/tags/show-await.marko_3*content"
	]], ["__tests__/tags/show-await.marko_1"]], "; D l b%;<button class=inc> </button><output></output><!><!>"],
	"__tests__/tags/show-await.marko": [$setup$1, ";b%;<!><!><!>"]
});
var show_await_default = _template("__tests__/tags/show-await.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_await($scope0_id, "#text/0", input.promise, (x) => {
		const $scope1_id = _scope_id();
		const $await_content__n__closures = new Set();
		let n = 1;
		_html(`<button class=inc>${_text_mark($scope1_id, "#text/1", x, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</button>${_el_mark($scope1_id, "#button/0")}<output></output>${_el_mark($scope1_id, "#output/2")}`);
		_try($scope1_id, "#text/3", () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			_html(`<span>${_text_mark($scope2_id, "#text/0", typeof document === "object" && n ? clientOnly() : "ok")}</span>`);
			_script($scope2_id, "__tests__/tags/show-await.marko_2");
			_subscribe($await_content__n__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/tags/show-await.marko", "8:4"), "__tests__/tags/show-await.marko_2_n#1:6/subscribe");
		}, void 0, (err) => {
			const $scope3_reason = _scope_reason();
			const $scope3_id = _scope_id();
			_html(`<i>caught ${_text_mark($scope3_id, "#text/0", err.message, 2, 4, 0)}</i>`);
			_scope($scope3_id, {}, "__tests__/tags/show-await.marko", "11:6");
		}, 0, "__tests__/tags/show-await.marko_3*content");
		_script($scope1_id, "__tests__/tags/show-await.marko_1");
		_patch_let($scope1_id, "__tests__/tags/show-await.marko_1_n#6/fill", n);
		_scope($scope1_id, {
			n,
			"ClosureScopes:n/7": $await_content__n__closures
		}, "__tests__/tags/show-await.marko", "4:2", { n: "5:8" });
	}, 1, 0, 1, 0, $scope0_reason, 0);
});

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko_1*shell": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c")};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 0), $fg__input_promise = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 1) << 1);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			show_await_default({ promise: input.promise });
			_patch_child_end();
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/template.marko_1_input_promise#0:4/setup");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "1:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko_1*shell"], $scope0_reason, 0);
	$fg__input_promise && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/template.marko_1_input_promise#0:4/setup", "input_promise");
	_scope($scope0_id, { input_promise: _write_if($scope0_reason, 0) && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.promise }, "__tests__/template.marko", 0, { input_promise: ["input.promise"] }) || $fg__input_promise && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_promise", input.promise, !_server_guard($scope0_reason, 1));
}, 1);
