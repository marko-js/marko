// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko/shell#1": "__tests__/template.marko/shell#1 !__tests__/template.marko/effect#0; D l%b%;<button> </button><!><!><!>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_items = _write_guard($scope0_reason, 0), $sg__input_items = _server_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id(), $fg__input_items = _filled_guard($scope0_reason, 0);
		$fg__input_items && _patch_write($scope1_id, "PatchMarkedWrite:x", item?.x, !$sg__input_items);
		let open = true;
		_html(`<button>${_text_mark($scope1_id, "#text/1", item.id, $wg__input_items, $scope0_reason, 0)}</button>${_el_mark($scope1_id, "#button/0")}`);
		const { id: $id, ...rest } = item || {};
		$fg__input_items && _patch_write($scope1_id, "PatchMarkedWrite:rest", rest, !$sg__input_items);
		_if(() => {
			if (open) {
				const $scope2_id = _scope_id();
				_html(`<p>${_text_mark($scope2_id, "#text/0", item.id + ":" + Object.keys(rest).join("+"), $wg__input_items)}</p>`);
				_client_guard($scope0_reason, 0) && _patch_render($scope2_id, "__tests__/template.marko/setup/rest#3");
				_scope($scope2_id, {}, "__tests__/template.marko", "4:4");
				return 0;
			}
		}, $scope1_id, "#text/2", 1, 1, 0, 0, 1);
		const { x: $x, ...$rest } = item || {};
		$fg__input_items && _patch_write($scope1_id, "PatchMarkedWrite:$rest", $rest, !$sg__input_items);
		_if(() => {
			if (!open) {
				const $scope3_id = _scope_id();
				_html(`<i>${_text_mark($scope3_id, "#text/0", item.x + ":" + Object.keys($rest).join("+"), $wg__input_items)}</i>`);
				_scope($scope3_id, {}, "__tests__/template.marko", "8:4");
				return 0;
			}
		}, $scope1_id, "#text/3", 1, 1, 0, 0, 1);
		_script($scope1_id, "__tests__/template.marko/effect#0");
		$fg__input_items && _patch_render($scope1_id, "__tests__/template.marko/setup/rest#3", "rest");
		$fg__input_items && _patch_render($scope1_id, "__tests__/template.marko/setup/x#4", "x");
		$fg__input_items && _patch_render($scope1_id, "__tests__/template.marko/setup/rest#5", "$rest");
		_patch_let($scope1_id, "__tests__/template.marko/fill/open#2", open);
		_scope($scope1_id, {
			"#LoopKey": item?.id,
			open,
			rest,
			x: item?.x,
			$rest
		}, "__tests__/template.marko", "1:2", {
			"#LoopKey": ["item.id", "1:6"],
			open: "2:8",
			rest: "5:21",
			x: "9:14",
			$rest: "9:20"
		});
	}, "id", $scope0_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#1", $scope0_reason, 0);
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
