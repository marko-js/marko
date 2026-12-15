// tags/show-await.marko
const $Card_content__walks = "b%c";
const $Card_content__template = "<!><!><!>";
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($Card_content__template);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Card_content__walks);
const $setup$1 = [[["a>Pa", "b5"]]];
_shells({
	b2: "b2",
	b3: "b3;D ;<b> </b>",
	b5: [[[[
		"Ta",
		"b3",
		"b2",
		"b1"
	]]], ";b%bD ;<!><!><p> </p>"],
	b: [$setup$1, `;${((_w0) => `b/${_w0}&b`)($Card_content__walks)};${((_w0) => `<!>${_w0}<!>`)($Card_content__template)}`]
});
var show_await_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const Card = { content: _content("b4", ({ promise, label }) => {
		const $scope1_id = _scope_id();
		const $Card_content__label__closures = /* @__PURE__ */ new Set();
		const $scope1_reason = _scope_reason(), $cg__label = _client_guard($scope1_reason, 1), $wg__label = _write_guard($scope1_reason, 1), $wi__label = _write_if($scope1_reason, 1);
		_await($scope1_id, "a", promise, (x) => {
			const $scope2_id = _scope_id();
			_try($scope2_id, "a", () => {
				_scope_reason();
				const $scope3_id = _scope_id();
				_html(`<b>${_text_mark($scope3_id, "a", label, $wg__label, $scope1_reason, 1)}</b>`);
				$cg__label && _patch_render($scope3_id, "b0");
				_subscribe(_unfilled_if($scope1_reason, 1) && $Card_content__label__closures, _scope($scope3_id, { _: $wi__label && _scope_with_id($scope2_id) }), $cg__label && "b0", $wg__label);
				$wg__label || _resume_branch($scope3_id);
			}, () => {
				_scope_reason();
				_scope_id();
				_html("wait");
			}, () => {
				_scope_reason();
				_scope_id();
				_html("failed");
			}, "b1", "b2", "b3");
			_html(`<p>${_text_mark($scope2_id, "b", x, _write_guard($scope1_reason, 0), $scope1_reason, 0)}</p>`);
			_scope($scope2_id, {});
		}, 1, 0, 0, 0, $scope1_reason, 0);
		$wi__label && _scope($scope1_id, { f: _unfilled_if($scope1_reason, 1) && $Card_content__label__closures });
	}, $scope0_id) };
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1 | _updates_from($scope0_reason, 1) << 3);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	Card.content({
		promise: input.promise,
		label: input.label
	});
	_patch_child_end();
	_scope($scope0_id, { a: _existing_scope($childScope) });
});

// template.marko
const $setup = [
	[],
	["a0"],
	["b>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => ` b/${_w0}&b`)($walks)};${((_w0) => `<button class=swap>swap</button>${_w0}<!>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let p = input.promise;
	_html(`<button class=swap>swap</button>${_el_mark($scope0_id, "a")}`);
	_set_scope_reason(2 | _updates_from($scope0_reason, 1) << 3);
	const $childScope = _peek_scope_id($scope0_id, "b", 0);
	show_await_default({
		promise: p,
		label: input.label
	});
	_patch_child_end();
	_script($scope0_id, "a0");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "a1", p);
	_scope($scope0_id, { b: _existing_scope($childScope) });
}, 1);
