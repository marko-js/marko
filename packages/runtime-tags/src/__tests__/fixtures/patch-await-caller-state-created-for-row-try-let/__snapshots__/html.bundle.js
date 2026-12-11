// tags/show-await.marko
const $template = "<!><!><!>";
const $setup = [[["Pa", "b6"]]];
_shells({
	b4: "b4",
	b5: "b5 !b0; D ;<button class=m> </button>",
	b6: [[[[
		"Ta",
		"b5",
		"b4"
	]]], ";b%;<!><!><!>"],
	b: [$setup, ";b%;<!><!><!>"]
});
var show_await_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_item = _client_guard($scope0_reason, 2), $cg__input_promise = _client_guard($scope0_reason, 1), $wi__input_promise__OR__input_item = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_item__closures = /* @__PURE__ */ new Set();
	_await($scope0_id, "a", input.promise, (x) => {
		const $scope1_id = _scope_id();
		const $await_content__x__closures = /* @__PURE__ */ new Set();
		_try($scope1_id, "a", () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			let m = x;
			_html(`<button${_attr("data-item", input.item, $scope2_id, "a", $scope0_reason, 2)} class=m>${_text_mark($scope2_id, "b", m)}</button>${_el_mark($scope2_id, "a")}`);
			_script($scope2_id, "b0");
			_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "b1", $cg__input_item);
			_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope2_id, "b2", $cg__input_promise);
			_filled_guard($scope0_reason, 1) && _patch_let($scope2_id, "b3", m);
			_subscribe(_unfilled_if($scope0_reason, 1) && $await_content__x__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_item__closures, _scope($scope2_id, {
				c: m,
				_: $wi__input_promise__OR__input_item && _scope_with_id($scope1_id)
			}), $cg__input_item && "b1"), $cg__input_promise && "b2");
		}, void 0, (err) => {
			_scope_reason();
			const $scope3_id = _scope_id();
			_html(_text_mark($scope3_id, "a", err.message, 2, 4, 0));
			_scope($scope3_id, {});
		}, 0, "b4");
		$wi__input_promise__OR__input_item && _scope($scope1_id, { g: _write_if($scope0_reason, 1) && _unfilled_if($scope0_reason, 1) && $await_content__x__closures });
	}, 1, 0, 1, 0, $scope0_reason, 1);
	_scope($scope0_id, { f: _write_if($scope0_reason, 2) && _unfilled_if($scope0_reason, 2) && $input_item__closures });
});

// template.marko
_shells({
	a: "a !;b%;<!><!><!>",
	a0: [[
		["a2"],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c")};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let p = input.promise;
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id();
		_set_scope_reason(10);
		const $childScope = _peek_scope_id($scope1_id, "a", 0);
		show_await_default({
			promise: p,
			item
		});
		_patch_child_end();
		_scope($scope1_id, {
			_: _scope_with_id($scope0_id),
			a: _existing_scope($childScope)
		});
	}, (item) => item, $scope0_id, "a", 1, 1, 1, 0, 0, "a0", $scope0_reason, 1);
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "a1", p);
	_scope($scope0_id, { f: _write_if($scope0_reason, 1) && p });
}, 1);
