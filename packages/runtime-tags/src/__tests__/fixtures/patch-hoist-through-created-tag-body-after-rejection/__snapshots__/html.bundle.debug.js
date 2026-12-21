// tags/wrap.marko
const $template$1 = "<div><!></div>";
const $walks$1 = "D%l";
const $setup$1 = [[]];
_shells({ "__tests__/tags/wrap.marko": "__tests__/tags/wrap.marko;D%;<div><!></div>" });
var wrap_default = _template("__tests__/tags/wrap.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<div>");
	_dynamic_tag($scope0_id, "#text/0", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</div>");
	_scope($scope0_id, {}, "__tests__/tags/wrap.marko", 0);
});

// template.marko
const $template = "<!><!><!><button> </button>";
const $walks = "b%b%b D l";
const $setup = [[], ["__tests__/template.marko/effect#1"]];
_shells({
	"__tests__/template.marko/content#2": "__tests__/template.marko/content#2;b%=ClosureScopes:4;<!><!><!>",
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#1;b%b%b D ;<!><!><!><button> </button>",
	"__tests__/template.marko/shell#4": "__tests__/template.marko/shell#4;D ;<b> </b>",
	"__tests__/template.marko/shell#6": "__tests__/template.marko/shell#6;D ;<i> </i>",
	"__tests__/template.marko/shell#8": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)("D%l")};${$template$1}`],
	"__tests__/template.marko/shell#9": "__tests__/template.marko/shell#9;D ;<span> </span>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_rows_length = _write_guard($scope0_reason, 1), $cg__input_rows_length = _client_guard($scope0_reason, 1), $wi__input_rows_length = _write_if($scope0_reason, 1), $sg__input_rows = _server_guard($scope0_reason, 0), $cg__input_rows = _client_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let read = "none";
	_if(() => {
		if (globalThis.__PATCH_HOIST_REJECTS__) {
			const $scope1_id = _scope_id();
			_html(`<b>${_text_mark($scope1_id, "#text/0", input.rows.length, $wg__input_rows_length, $scope0_reason, 1)}</b>`);
			$cg__input_rows_length && _patch_render($scope1_id, "__tests__/template.marko/setup/input_rows_length#5");
			_scope($scope1_id, { _: $wi__input_rows_length && _scope_with_id($scope0_id) }, "__tests__/template.marko", "2:2");
			return 0;
		} else {
			const $scope2_id = _scope_id();
			_html(`<i>${_text_mark($scope2_id, "#text/0", input.rows.length, $wg__input_rows_length, $scope0_reason, 1)}</i>`);
			$cg__input_rows_length && _patch_render($scope2_id, "__tests__/template.marko/setup/input_rows_length#7");
			_scope($scope2_id, { _: $wi__input_rows_length && _scope_with_id($scope0_id) }, "__tests__/template.marko", "3:2");
			return 1;
		}
	}, $scope0_id, "#text/0", 1, 0, 1, 0, 0, ["__tests__/template.marko/shell#4", "__tests__/template.marko/shell#6"], 0, 0);
	_for_of(input.rows, (row) => {
		const $scope3_id = _scope_id();
		const $wrap_content__subscribers = new Set();
		const $for_content__row_items__closures = new Set();
		_set_scope_reason(0);
		const $childScope = _peek_scope_id($scope3_id, "#childScope/0", 0);
		wrap_default({ content: _content("__tests__/template.marko/content#2", () => {
			const $scope4_reason = _scope_reason();
			const $scope4_id = _scope_id();
			_for_of(row.items, (item) => {
				const $scope5_id = _scope_id(), $fg__input_rows = _filled_guard($scope0_reason, 0);
				$fg__input_rows && _patch_write($scope5_id, "PatchMarkedWrite:item_label", item?.label, !$sg__input_rows);
				const label = _bind_resume(() => row.id + ":" + item.label, "__tests__/template.marko/fn/$label#0", $scope5_id);
				$fg__input_rows && _patch_write($scope5_id, "PatchMarkedWrite:label", label, !$sg__input_rows);
				_html(`<span>${_text_mark($scope5_id, "#text/0", item.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</span>`);
				_scope($scope5_id, {
					item_label: item?.label,
					label,
					_: _scope_with_id($scope4_id)
				}, "__tests__/template.marko", "6:6", {
					item_label: ["item.label", "6:10"],
					label: "7:14"
				});
				_debug_assert_hoist(label);
			}, "id", $scope4_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#9", $scope0_reason, 0);
			$cg__input_rows && _patch_render($scope4_id, "__tests__/template.marko/subscribe/row_items#3");
			_subscribe(_unfilled_if($scope0_reason, 0) && $for_content__row_items__closures, _subscribe($wrap_content__subscribers, _scope($scope4_id, { _: _scope_with_id($scope3_id) }, "__tests__/template.marko", "5:4")), $cg__input_rows && "__tests__/template.marko/subscribe/row_items#3");
		}, $scope3_id, 0) });
		_patch_child_end();
		_scope($scope3_id, {
			"#LoopKey": row?.id,
			"ClosureScopes:4": $wrap_content__subscribers,
			"ClosureScopes:row_items/10": _write_if($scope0_reason, 0) && _unfilled_if($scope0_reason, 0) && $for_content__row_items__closures,
			"#childScope/0": _existing_scope($childScope)
		}, "__tests__/template.marko", "4:2", { "#LoopKey": ["row.id", "4:6"] });
	}, "id", $scope0_id, "#text/1", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#8", $scope0_reason, 0);
	_html(`<button>${_text_mark($scope0_id, "#text/3", read, 1, 0, 0)}</button>${_el_mark($scope0_id, "#button/2")}`);
	_script($scope0_id, "__tests__/template.marko/effect#1");
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
