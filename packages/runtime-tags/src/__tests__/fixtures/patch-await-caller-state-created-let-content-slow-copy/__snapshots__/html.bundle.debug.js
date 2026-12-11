// tags/show-await.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[["PatchAwaitBody:#text/0", "__tests__/tags/show-await.marko_1*content"]]];
_shells({
	"__tests__/tags/show-await.marko_1*content": "__tests__/tags/show-await.marko_1*content !__tests__/tags/show-await.marko_1; b%bD ;<button class=hide>hide</button><!><p> </p>",
	"__tests__/tags/show-await.marko": [$setup$1, ";b%;<!><!><!>"]
});
var show_await_default = _template("__tests__/tags/show-await.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_content = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_content__closures = new Set();
	_await($scope0_id, "#text/0", input.promise, (x) => {
		const $scope1_id = _scope_id();
		let shown = input.content;
		_html(`<button class=hide>hide</button>${_el_mark($scope1_id, "#button/0")}`);
		_dynamic_tag($scope1_id, "#text/1", _client_renders($scope0_reason, 1) ? 0 : shown, {}, 2, 0, 0, 1, $cg__input_content << 1, 0, 1);
		_html(`<p>${_text_mark($scope1_id, "#text/2", x, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
		_script($scope1_id, "__tests__/tags/show-await.marko_1");
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "__tests__/tags/show-await.marko_1_input_content#0:4/subscribe", $cg__input_content);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_content__closures, _scope($scope1_id, {}, "__tests__/tags/show-await.marko", "1:2"), $cg__input_content && "__tests__/tags/show-await.marko_1_input_content#0:4/subscribe");
	}, 1, 0, 1, 0, $scope0_reason, 0);
	_scope($scope0_id, { "ClosureScopes:input_content/5": _write_if($scope0_reason, 1) && _unfilled_if($scope0_reason, 1) && $input_content__closures }, "__tests__/tags/show-await.marko", 0);
});

// template.marko
const $template = "<button class=swap>swap</button><!><!>";
const $walks = " b%c";
const $setup = [[], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0; b%;<button class=swap>swap</button><!><!>",
	"__tests__/template.marko_1*shell": [[
		["__tests__/template.marko_1_p#0:6/setup"],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c")};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let p = input.promise;
	_html(`<button class=swap>swap</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(2);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			show_await_default({
				promise: p,
				content: _content_resume("__tests__/template.marko_2*content", () => {
					_scope_reason();
					const $scope2_id = _scope_id();
					_html("<em>static</em>");
				}, $scope1_id)
			});
			_patch_child_end();
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "3:2");
			return 0;
		}
	}, $scope0_id, "#text/1", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/template.marko_1*shell"], $scope0_reason, 1);
	_script($scope0_id, "__tests__/template.marko_0");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/template.marko_0_p#6/fill", p);
	_scope($scope0_id, { p: _write_if($scope0_reason, 1) && p }, "__tests__/template.marko", 0, { p: "1:6" });
}, 1);
