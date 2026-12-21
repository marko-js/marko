// tags/field.marko
const $template = "<label> </label><input>";
const $walks = " D l b";
const $setup$1 = [[]];
_shells({ b: "b; D l ;<label> </label><input>" });
var field_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const uid = input.uid || _id("A");
	_html(`<label${_attr("for", uid, $scope0_id, "a", $scope0_reason, 1)}>${_text_mark($scope0_id, "b", input.name, _write_guard($scope0_reason, 2), $scope0_reason, 2)}</label>${_el_mark($scope0_id, "a", _write_guard($scope0_reason, 1))}<input${_attr("id", uid, $scope0_id, "c", $scope0_reason, 1)}${_attr("aria-describedby", input.heading, $scope0_id, "c", $scope0_reason, 3)}>${_el_mark($scope0_id, "c", _write_guard($scope0_reason, 0))}`);
	_scope($scope0_id, {});
});

// tags/loaded.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({ c: [$setup, `;${((_w0) => `/${_w0}&%c`)($walks)};${((_w0) => `${_w0}<!><!>`)($template)}`] });
var loaded_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_set_scope_reason(_updates_from($scope0_reason, 0) << 5);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	field_default({ name: input.name });
	_patch_child_end();
	_dynamic_tag($scope0_id, "b", input.content, {}, 10, 0, 0, _write_guard($scope0_reason, 1), $scope0_reason, 1);
	_scope($scope0_id, { a: _existing_scope($childScope) });
});

// template.marko
_shells({
	a2: [[
		[],
		[],
		["a>", $setup$1]
	]],
	a6: "a6;b%;<!><!><!>",
	a5: [[[["Pa", "a6"]]], ";b%;<!><!><!>"],
	a: "a;b%;<!><!><!>",
	a4: [[[[
		"Ta",
		"a5",
		"",
		"a3"
	]]], ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_loaded = _client_guard($scope0_reason, 2), $wg__input_items__OR__input_loaded = _write_guard($scope0_reason, 0), $wi__input_items__OR__input_loaded = _write_if($scope0_reason, 0), $cg__input_items = _client_guard($scope0_reason, 1), $ui__input_items__OR__input_loaded = _unfilled_if($scope0_reason, 0), $wi__input_items = _write_if($scope0_reason, 1), $ui__input_items = _unfilled_if($scope0_reason, 1), $wi__input_loaded = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let $input_loaded__closures;
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id();
		$input_loaded__closures ||= /* @__PURE__ */ new Set();
		const $for_content__item_promise__closures = /* @__PURE__ */ new Set();
		_try($scope1_id, "a", () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			_await($scope2_id, "a", item.promise, (ready) => {
				const $scope3_id = _scope_id(), $ui__input_loaded = _unfilled_if($scope0_reason, 2), $fg__input_items = _filled_guard($scope0_reason, 1);
				$fg__input_items && $ui__input_loaded && _patch_write($scope3_id, "xc", ready, !_server_guard($scope0_reason, 1));
				_dynamic_tag($scope3_id, "a", _client_renders($scope0_reason, 0) ? 0 : input.loaded ? loaded_default : "section", { name: ready }, 17, _content_resume("a2", () => {
					const $scope4_id = _scope_id();
					_scope_reason();
					_set_scope_reason(0);
					const $childScope = _peek_scope_id($scope4_id, "a", 1);
					field_default({ name: item.key });
					_patch_child_end();
					_scope($scope4_id, {
						_: $wi__input_items__OR__input_loaded && _scope_with_id($scope3_id),
						a: _existing_scope($childScope)
					});
				}, $scope3_id, ($scope) => [
					$scope && { M: item?.key },
					$scope && { _: $scope($scope1_id) },
					$scope && { _: $scope($scope2_id) }
				]), 0, $wg__input_items__OR__input_loaded, $scope0_reason, 0);
				_unfilled_if($scope0_reason, 2) && ($cg__input_loaded || $cg__input_items) && _patch_subscribe($scope3_id, "a1");
				_patch_render($scope3_id, "a8", ((_filled_guard($scope0_reason, 2) ? " ^^^e" : "") + ($fg__input_items ? " c" : "")).slice(1), $scope0_reason, 0);
				$wi__input_items__OR__input_loaded && _subscribe($ui__input_loaded && $input_loaded__closures, _scope($scope3_id, { c: $wi__input_loaded && _unfilled_if($scope0_reason, 0) && ready }), $cg__input_loaded && "a1", $wg__input_items__OR__input_loaded);
			}, 1, 0, 0, $scope0_reason, 1);
			_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope2_id, "a0", 1);
			$wi__input_items__OR__input_loaded && _subscribe(_unfilled_if($scope0_reason, 1) && $for_content__item_promise__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), $cg__input_items && "a0", 0);
			$wi__input_items__OR__input_loaded && _resume_branch($scope2_id);
		}, () => {
			_scope_reason();
			_scope_id();
			_set_scope_reason(0);
			_patch_child(0);
			field_default({ name: "loading" });
			_patch_child_end();
		}, void 0, "a3");
		$wi__input_items__OR__input_loaded && _scope($scope1_id, {
			M: _unfilled_if($scope0_reason, 2) && item?.key,
			_: _scope_with_id($scope0_id),
			g: $wi__input_items && _unfilled_if($scope0_reason, 0) && $for_content__item_promise__closures
		});
	}, "key", $scope0_id, "a", 1, 1, 1, 0, 0, "a4", $scope0_reason, 1);
	_scope($scope0_id, {
		e: $wi__input_items && $ui__input_items__OR__input_loaded && input.loaded,
		f: $wi__input_loaded && ($ui__input_items__OR__input_loaded || $ui__input_items) && $input_loaded__closures
	}) || _filled_guard($scope0_reason, 2) && $ui__input_items && _patch_write($scope0_id, "xe", input.loaded, !_server_guard($scope0_reason, 2)) && $cg__input_items && _patch_subscribers($scope0_id, "a7", "e");
}, 1);
