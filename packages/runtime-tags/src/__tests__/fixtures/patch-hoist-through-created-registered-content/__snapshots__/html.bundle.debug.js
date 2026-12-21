// template.marko
const $template = "<!><!><button> </button>";
const $walks = "b%b D l";
const $setup = [[], ["__tests__/template.marko/effect#1"]];
_shells({
	"__tests__/template.marko/content#2": "__tests__/template.marko/content#2",
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#1;b%b D ;<!><!><button> </button>",
	"__tests__/template.marko/shell#4": "__tests__/template.marko/shell#4;b%;<!><!><!>",
	"__tests__/template.marko/shell#6": "__tests__/template.marko/shell#6;D ;<span> </span>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $sg__input_rows = _server_guard($scope0_reason, 0), $cg__input_rows = _client_guard($scope0_reason, 0), $wg__input_rows = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let read = "none";
	_for_of(input.rows, (row) => {
		const $scope1_id = _scope_id(), $ui__input_rows = _unfilled_if($scope0_reason, 0);
		const $Items_content__subscribers = new Set();
		const $for_content__row_items__closures = new Set();
		const Items = { content: _content_resume("__tests__/template.marko/content#2", () => {
			const $scope2_id = _scope_id();
			const $scope2_reason = _scope_reason();
			_for_of(row.items, (item) => {
				const $scope3_id = _scope_id(), $fg__input_rows = _filled_guard($scope0_reason, 0);
				$fg__input_rows && _patch_write($scope3_id, "PatchMarkedWrite:item_label", item?.label, !$sg__input_rows);
				const label = _bind_resume(() => row.id + ":" + item.label, "__tests__/template.marko/fn/$label#0", $scope3_id);
				$fg__input_rows && _patch_write($scope3_id, "PatchMarkedWrite:label", label, !$sg__input_rows);
				_html(`<span>${_text_mark($scope3_id, "#text/0", item.label, $wg__input_rows, $scope0_reason, 0)}</span>`);
				_scope($scope3_id, {
					item_label: item?.label,
					label,
					_: _scope_with_id($scope2_id)
				}, "__tests__/template.marko", "4:6", {
					item_label: ["item.label", "4:10"],
					label: "5:14"
				});
				_debug_assert_hoist(label);
			}, "id", $scope2_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#6", $scope0_reason, 0);
			$cg__input_rows && _patch_render($scope2_id, "__tests__/template.marko/subscribe/row_items#3");
			_subscribe(_unfilled_if($scope0_reason, 0) && $for_content__row_items__closures, _subscribe($Items_content__subscribers, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "3:4")), $cg__input_rows && "__tests__/template.marko/subscribe/row_items#3");
		}, $scope1_id) };
		_dynamic_tag($scope1_id, "#text/0", _client_renders($scope0_reason, 0) ? 0 : row.items.length > 0 && Items, {}, 2, 0, 0, $wg__input_rows, $scope0_reason, 0);
		$ui__input_rows && _patch_write($scope1_id, "PatchWrite:Items", Items, 1);
		$cg__input_rows && _patch_render($scope1_id, "__tests__/template.marko/setup/row_items_length+Items#5");
		_scope($scope1_id, {
			"#LoopKey": row?.id,
			Items: $ui__input_rows && Items,
			"ClosureScopes:2": $Items_content__subscribers,
			"ClosureScopes:row_items/8": _write_if($scope0_reason, 0) && $for_content__row_items__closures
		}, "__tests__/template.marko", "2:2", {
			"#LoopKey": ["row.id", "2:6"],
			Items: "3:11"
		});
	}, "id", $scope0_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#4", $scope0_reason, 0);
	_html(`<button>${_text_mark($scope0_id, "#text/2", read, 1, 0, 0)}</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#1");
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
