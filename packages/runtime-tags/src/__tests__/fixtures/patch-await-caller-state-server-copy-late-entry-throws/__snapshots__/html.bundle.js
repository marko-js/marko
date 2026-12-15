// tags/show-await.marko
const $template = "<!><!><!>";
const $setup$1 = [[["Pa", "b3"]]];
_shells({
	b1: "b1;D ;<b> </b>",
	b2: "b2",
	b3: [[[[
		"Ta",
		"b1",
		"b2"
	]]], ";b%bD ;<!><!><p> </p>"],
	b: [$setup$1, ";b%;<!><!><!>"],
	b0: "b0;D ;<i> </i>"
});
var show_await_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 1), $cg__input_json = _client_guard($scope0_reason, 2), $wg__input_json = _write_guard($scope0_reason, 2), $wi__input_json = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $input_json__closures = /* @__PURE__ */ new Set();
	_await($scope0_id, "a", input.promise, (x) => {
		const $scope1_id = _scope_id();
		_try($scope1_id, "a", () => {
			_scope_reason();
			const $scope3_id = _scope_id();
			_html(`<b>${_text_mark($scope3_id, "a", JSON.parse(input.json).v, $wg__input_json, $scope0_reason, 2)}</b>`);
			_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope3_id, "b5", $cg__input_json);
			_subscribe(_unfilled_if($scope0_reason, 2) && $input_json__closures, _scope($scope3_id, { _: $wi__input_json && _scope_with_id($scope1_id) }), $cg__input_json && "b5", $wg__input_json);
			$wg__input_json || _resume_branch($scope3_id);
		}, void 0, (err) => {
			const $scope2_reason = _scope_reason();
			const $scope2_id = _scope_id();
			_html(`<em>${_text_mark($scope2_id, "a", err.name, 1, 4, 0)} ${_text_mark($scope2_id, "b", input.label, _write_guard($scope0_reason, 1) * 2, $scope0_reason, 1)}</em>`);
			_if(() => {
				if (err) {
					const $scope4_id = _scope_id();
					_html(`<i>${_text_mark($scope4_id, "a", err.message, 1, 4, 0)}</i>`);
					_scope($scope4_id, { _: _write_if($scope2_reason, 1) && _scope_with_id($scope2_id) });
					return 0;
				}
			}, $scope2_id, "c", 1, _write_guard($scope2_reason, 0), 1, 0, 0, ["b0"]);
			_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope2_id, "b4", $cg__input_label);
			_subscribe(_unfilled_if($scope0_reason, 1) && $input_label__closures, _scope($scope2_id, {
				g: _unfilled_if($scope2_reason, 0) && err?.message,
				_: _scope_with_id($scope1_id)
			}), $cg__input_label && "b4");
		}, 0, "b2", "b1");
		_html(`<p>${_text_mark($scope1_id, "b", x, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
		_scope($scope1_id, {});
	}, 1, 0, 1, 0, $scope0_reason, 0);
	_scope($scope0_id, {
		e: input.label,
		g: _write_if($scope0_reason, 1) && $input_label__closures,
		h: $wi__input_json && _unfilled_if($scope0_reason, 2) && $input_json__closures
	}) || _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "xe", input.label, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "b6", "e");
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
	_set_scope_reason(2 | (_updates_from($scope0_reason, 2) << 3 | _updates_from($scope0_reason, 1) << 5));
	const $childScope = _peek_scope_id($scope0_id, "b", 0);
	show_await_default({
		promise: p,
		json: input.json,
		label: input.label
	});
	_patch_child_end();
	_script($scope0_id, "a0");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "a1", p);
	_scope($scope0_id, { b: _existing_scope($childScope) });
}, 1);
