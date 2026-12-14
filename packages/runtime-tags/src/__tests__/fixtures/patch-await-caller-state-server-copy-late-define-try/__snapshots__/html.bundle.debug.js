// tags/show-await.marko
const $Card_content__walks = "b%c";
const $Card_content__template = "<!><!><!>";
const $template$1 = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($Card_content__template);
const $walks$1 = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Card_content__walks);
const $setup$1 = [[["#childScope/0>PatchAwaitBody:#text/0", "__tests__/tags/show-await.marko_2*content"]]];
_shells({
	"__tests__/tags/show-await.marko_4*content": "__tests__/tags/show-await.marko_4*content",
	"__tests__/tags/show-await.marko_3*content": "__tests__/tags/show-await.marko_3*content;D ;<b> </b>",
	"__tests__/tags/show-await.marko_2*content": [[[[
		"PatchTryBody:#text/0",
		"__tests__/tags/show-await.marko_3*content",
		"__tests__/tags/show-await.marko_4*content",
		"__tests__/tags/show-await.marko_5*content"
	]]], ";b%bD ;<!><!><p> </p>"],
	"__tests__/tags/show-await.marko": [$setup$1, `;${((_w0) => `b/${_w0}&b`)($Card_content__walks)};${((_w0) => `<!>${_w0}<!>`)($Card_content__template)}`]
});
var show_await_default = _template("__tests__/tags/show-await.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const Card = { content: _content("__tests__/tags/show-await.marko_1*content", ({ promise, label }) => {
		const $scope1_id = _scope_id();
		const $Card_content__label__closures = new Set();
		const $scope1_reason = _scope_reason(), $cg__label = _client_guard($scope1_reason, 1), $wg__label = _write_guard($scope1_reason, 1), $wi__label = _write_if($scope1_reason, 1);
		_await($scope1_id, "#text/0", promise, (x) => {
			const $scope2_id = _scope_id();
			_try($scope2_id, "#text/0", () => {
				const $scope3_reason = _scope_reason();
				const $scope3_id = _scope_id();
				_html(`<b>${_text_mark($scope3_id, "#text/0", label, $wg__label, $scope1_reason, 1)}</b>`);
				$cg__label && _patch_render($scope3_id, "__tests__/tags/show-await.marko_3_label#1:4/subscribe");
				_subscribe(_unfilled_if($scope1_reason, 1) && $Card_content__label__closures, _scope($scope3_id, { _: $wi__label && _scope_with_id($scope2_id) }, "__tests__/tags/show-await.marko", "3:6"), $cg__label && "__tests__/tags/show-await.marko_3_label#1:4/subscribe", $wg__label);
				$wg__label || _resume_branch($scope3_id);
			}, () => {
				_scope_reason();
				const $scope5_id = _scope_id();
				_html("wait");
			}, () => {
				_scope_reason();
				const $scope4_id = _scope_id();
				_html("failed");
			}, "__tests__/tags/show-await.marko_5*content", "__tests__/tags/show-await.marko_4*content", "__tests__/tags/show-await.marko_3*content");
			_html(`<p>${_text_mark($scope2_id, "#text/1", x, _write_guard($scope1_reason, 0), $scope1_reason, 0)}</p>`);
			_scope($scope2_id, {}, "__tests__/tags/show-await.marko", "2:4");
		}, 1, 0, 0, 0, $scope1_reason, 0);
		$wi__label && _scope($scope1_id, { "ClosureScopes:label/5": _unfilled_if($scope1_reason, 1) && $Card_content__label__closures }, "__tests__/tags/show-await.marko", "1:2");
	}, $scope0_id) };
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1 | _updates_from($scope0_reason, 1) << 3);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	Card.content({
		promise: input.promise,
		label: input.label
	});
	_patch_child_end();
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/tags/show-await.marko", 0);
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button class=swap>swap</button>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&b`)($walks$1);
const $setup = [
	[],
	["__tests__/template.marko_0"],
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
	_script($scope0_id, "__tests__/template.marko_0");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/template.marko_0_p#6/fill", p);
	_scope($scope0_id, { "#childScope/1": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
