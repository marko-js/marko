// tags/show-await.marko
const $template = "<!><!><!>";
const $setup$1 = [[["Pa", "b5"]]];
_shells({
	b2: "b2",
	b3: "b3;D ;<b> </b>",
	b5: [[[[
		"Ta",
		"b3",
		"b2"
	]]], ";b%bD ;<!><!><p> </p>"],
	b: [$setup$1, ";b%;<!><!><!>"]
});
var show_await_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_promise = _client_guard($scope0_reason, 0), $wg__input_promise = _write_guard($scope0_reason, 0), $cg__input_label = _client_guard($scope0_reason, 1), $wg__input_label = _write_guard($scope0_reason, 1), $wi__input_label = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	_await($scope0_id, "a", input.promise, (x) => {
		const $scope1_id = _scope_id();
		const $await_content__x__closures = /* @__PURE__ */ new Set();
		_filled_guard($scope0_reason, 0) && _patch_write($scope1_id, "xd", x, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope1_id, "b4", "d");
		_try($scope1_id, "a", () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			_html(`<b>${_text_mark($scope2_id, "a", input.label, $wg__input_label, $scope0_reason, 1)}</b>`);
			_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope2_id, "b1", $cg__input_label);
			_subscribe(_unfilled_if($scope0_reason, 1) && $input_label__closures, _scope($scope2_id, { _: $wi__input_label && _scope_with_id($scope1_id) }), $cg__input_label && "b1", $wg__input_label);
			$wg__input_label || _resume_branch($scope2_id);
		}, void 0, () => {
			_scope_reason();
			const $scope3_id = _scope_id();
			_html(`<em>${_text_mark($scope3_id, "a", x, $wg__input_promise, $scope0_reason, 0)}</em>`);
			_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope3_id, "b0", $cg__input_promise);
			_subscribe(_unfilled_if($scope0_reason, 0) && $await_content__x__closures, _scope($scope3_id, { _: _scope_with_id($scope1_id) }), $cg__input_promise && "b0", $wg__input_promise);
			$wg__input_promise || _resume_branch($scope3_id);
		}, 0, "b2", "b3");
		_html(`<p>${_text_mark($scope1_id, "b", x, $wg__input_promise, $scope0_reason, 0)}</p>`);
		_scope($scope1_id, {
			d: x,
			g: _write_if($scope0_reason, 0) && $await_content__x__closures
		});
	}, 1, 0, 1, 0, $scope0_reason, 0);
	_scope($scope0_id, { f: $wi__input_label && _unfilled_if($scope0_reason, 1) && $input_label__closures });
});

// template.marko
const $setup = [
	[],
	["a0"],
	["b>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => ` b/${_w0}&b`)("b%c")};${((_w0) => `<button class=swap>swap</button>${_w0}<!>`)($template)}`] });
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
