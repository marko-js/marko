// tags/show-await.marko
const $Row_content__walks = "b%c";
const $Row_content__template = "<!><!><!>";
const $template$1 = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($Row_content__template);
const $walks$1 = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Row_content__walks);
const $setup$1 = [[["#childScope/0>PatchAwaitBody:#text/0", "__tests__/tags/show-await.marko/shell#4"]]];
_shells({
	"__tests__/tags/show-await.marko/shell#4": "__tests__/tags/show-await.marko/shell#4;D ;<p> </p>",
	"__tests__/tags/show-await.marko": [$setup$1, `;${((_w0) => `b/${_w0}&b`)($Row_content__walks)};${((_w0) => `<!>${_w0}<!>`)($Row_content__template)}`]
});
var show_await_default = _template("__tests__/tags/show-await.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_promise = _updates_from($scope0_reason, 0), $wg__input_promise = _write_guard($scope0_reason, 0), $cg__input_promise = _client_guard($scope0_reason, 0), $wi__input_promise = _write_if($scope0_reason, 0), $ui__input_label = _unfilled_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_promise__closures = new Set();
	const Row = { content: _content("__tests__/tags/show-await.marko/content#0", ({ text }) => {
		const $scope1_id = _scope_id(), $ui__input_promise = _unfilled_if($scope0_reason, 0);
		const $scope1_reason = _scope_reason(), $uf__text = _updates_from($scope1_reason, 0), $wg__text = _write_guard($scope1_reason, 0), $fg__text = _filled_guard($scope1_reason, 0), $wi__text = _write_if($scope1_reason, 0);
		_await($scope1_id, "#text/0", text && input.promise, (x) => {
			const $scope2_id = _scope_id();
			_filled_guard(($uf__input_promise | $uf__text) << 1, 0) && _patch_write($scope2_id, "PatchMarkedWrite:x", x, !_server_guard(($uf__input_promise | $uf__text) << 1, 0));
			_html(`<p>${_text_mark($scope2_id, "#text/0", x, $wg__input_promise || $wg__text, ($uf__input_promise | $uf__text) << 1, 0)}</p>`);
			_script($scope2_id, "__tests__/tags/show-await.marko/effect/x#2", $wg__input_promise || $wg__text, _filled_guard(($uf__input_promise | $uf__text) << 1, 0) && ($cg__input_promise || _client_guard($scope1_reason, 0) ? 2 : 1));
			_scope($scope2_id, { x }, "__tests__/tags/show-await.marko", "2:4", { x: "2:10" });
		}, 1, 0, 0, ($uf__input_promise | $uf__text) << 1, 0);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "__tests__/tags/show-await.marko/subscribe/input_promise#1", 1);
		_patch_render($scope1_id, "__tests__/tags/show-await.marko/setup/input_promise+text#3", ((_filled_guard($scope0_reason, 0) ? " ^input_promise" : "") + ($fg__text ? " text" : "")).slice(1), ($uf__input_promise | $uf__text) << 1, 0);
		($wi__input_promise || $wi__text) && _subscribe($ui__input_promise && $input_promise__closures, _scope($scope1_id, {
			text: $wi__input_promise && ($ui__input_promise || _unfilled_if($scope1_reason, 0)) && text,
			_: _scope_with_id($scope0_id)
		}, "__tests__/tags/show-await.marko", "1:2", { text: "1:15" }), $cg__input_promise && "__tests__/tags/show-await.marko/subscribe/input_promise#1", 0) || $fg__text && $ui__input_promise && _patch_write($scope1_id, "PatchMarkedWrite:text", text, !_server_guard($scope1_reason, 0));
		($wi__input_promise || $wi__text) && _resume_branch($scope1_id);
	}, $scope0_id) };
	_set_scope_reason(_updates_from($scope0_reason, 1) << 1);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	Row.content({ text: input.label });
	_patch_child_end();
	_scope($scope0_id, {
		input_promise: _write_if($scope0_reason, 1) && ($ui__input_label || _unfilled_if($scope0_reason, 0)) && input.promise,
		"ClosureScopes:input_promise/5": $wi__input_promise && $input_promise__closures,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/tags/show-await.marko", 0, { input_promise: ["input.promise"] }) || _filled_guard($scope0_reason, 0) && $ui__input_label && _patch_write($scope0_id, "PatchMarkedWrite:input_promise", input.promise, !_server_guard($scope0_reason, 0));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button class=swap>swap</button>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&b`)($walks$1);
const $setup = [
	[],
	["__tests__/template.marko/effect#0"],
	["#childScope/1>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => ` b/${_w0}&b`)($walks$1)};${((_w0) => `<button class=swap>swap</button>${_w0}<!>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let p = input.promise;
	_html(`<button class=swap>swap</button>${_el_mark($scope0_id, "#button/0")}`);
	_set_scope_reason(2 | _updates_from($scope0_reason, 1) << 3);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/1", 0);
	show_await_default({
		promise: p,
		label: input.label
	});
	_patch_child_end();
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/template.marko/fill/p#1", p);
	_scope($scope0_id, { "#childScope/1": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
