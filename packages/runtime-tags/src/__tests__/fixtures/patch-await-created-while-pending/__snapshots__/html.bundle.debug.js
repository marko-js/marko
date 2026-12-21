// template.marko
const $template = "<button> </button><!><!>";
const $walks = " D l%c";
const $setup = [[[
	"PatchTryBody:#text/2",
	"__tests__/template.marko/shell#5",
	"",
	"__tests__/template.marko/content#2"
]], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko/shell#7": "__tests__/template.marko/shell#7;D%;<div><!> done</div>",
	"__tests__/template.marko/shell#5": "__tests__/template.marko/shell#5; ;<section></section>",
	"__tests__/template.marko": [$setup, "; D l%;<button> </button><!><!>"],
	"__tests__/template.marko/shell#6": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko/shell#7"]]], ";b%;<!><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_items = _client_guard($scope0_reason, 0), $wg__input_items = _write_guard($scope0_reason, 0), $wi__input_items = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_items__closures = new Set();
	let count = 0;
	_html(`<button>${_text_mark($scope0_id, "#text/1", count)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_try($scope0_id, "#text/2", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_html("<section>");
		_for_of(input.items, (item) => {
			const $scope3_id = _scope_id();
			const $for_content__item_msg__closures = new Set();
			_await($scope3_id, "#text/0", item.promise, () => {
				const $scope4_id = _scope_id();
				_html(`<div>${_text_mark($scope4_id, "#text/0", item.msg, $wg__input_items, $scope0_reason, 0)} done</div>`);
				_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope4_id, "__tests__/template.marko/subscribe/item_msg#3", $cg__input_items);
				_subscribe(_unfilled_if($scope0_reason, 0) && $for_content__item_msg__closures, _scope($scope4_id, {}, "__tests__/template.marko", "6:8"), $cg__input_items && "__tests__/template.marko/subscribe/item_msg#3", $wg__input_items);
				$wg__input_items || _resume_branch($scope4_id);
			}, 1, 0, 0, $scope0_reason, 0);
			$wi__input_items && _scope($scope3_id, { "ClosureScopes:item_msg/8": _unfilled_if($scope0_reason, 0) && $for_content__item_msg__closures }, "__tests__/template.marko", "5:6");
		}, "id", $scope1_id, "#section/0", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#6", $scope0_reason, 0);
		_html(`</section>${_el_mark($scope1_id, "#section/0")}`);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/input_items#1", $cg__input_items);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_items__closures, _scope($scope1_id, { _: $wi__input_items && _scope_with_id($scope0_id) }, "__tests__/template.marko", "3:2"), $cg__input_items && "__tests__/template.marko/subscribe/input_items#1");
	}, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html("<em>loading</em>");
	}, void 0, "__tests__/template.marko/content#2");
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/count#4", count);
	_scope($scope0_id, {
		count,
		"ClosureScopes:input_items/7": $wi__input_items && _unfilled_if($scope0_reason, 0) && $input_items__closures
	}, "__tests__/template.marko", 0, { count: "1:6" });
}, 1);
