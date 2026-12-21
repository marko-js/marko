// template.marko
const $template = "<!><!><!><!>";
const $walks = "b%b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%b%;<!><!><!><!>",
	"__tests__/template.marko/shell#2": "__tests__/template.marko/shell#2 !__tests__/template.marko/effect#0; D l%;<button> </button><!><!>",
	"__tests__/template.marko/shell#8": "__tests__/template.marko/shell#8 !__tests__/template.marko/effect#1; D l%;<button> </button><!><!>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $sg__input_items = _server_guard($scope0_reason, 0), $wg__input_items = _write_guard($scope0_reason, 0), $wg__input_pairs = _write_guard($scope0_reason, 1), $sg__input_pairs = _server_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_for_of(input.items, ({ id, ...item }) => {
		const $scope1_id = _scope_id(), $fg__input_items = _filled_guard($scope0_reason, 0);
		$fg__input_items && _patch_write($scope1_id, "PatchMarkedWrite:x", item.x, !$sg__input_items);
		let open = true;
		const { name, ...details } = item;
		$fg__input_items && _patch_write($scope1_id, "PatchMarkedWrite:name", name, !$sg__input_items);
		$fg__input_items && _patch_write($scope1_id, "PatchMarkedWrite:details", details, !$sg__input_items);
		_html(`<button>${_text_mark($scope1_id, "#text/1", id, $wg__input_items, $scope0_reason, 0)}</button>${_el_mark($scope1_id, "#button/0")}`);
		const { id: $id, name: $name, x: $x, ...others } = item;
		$fg__input_items && _patch_write($scope1_id, "PatchMarkedWrite:others", others, !$sg__input_items);
		_if(() => {
			if (open) {
				const $scope2_id = _scope_id();
				_html(`<p>${_text_mark($scope2_id, "#text/0", name + item.x + ":" + Object.keys(details).join("+") + ":" + Object.keys(others).join("+"), $wg__input_items)}</p>`);
				_scope($scope2_id, {}, "__tests__/template.marko", "5:4");
				return 0;
			}
		}, $scope1_id, "#text/2", 1, 1, 0, 0, 1);
		_script($scope1_id, "__tests__/template.marko/effect#0");
		$fg__input_items && _patch_render($scope1_id, "__tests__/template.marko/setup/name#4", "name");
		$fg__input_items && _patch_render($scope1_id, "__tests__/template.marko/setup/details#5", "details");
		$fg__input_items && _patch_render($scope1_id, "__tests__/template.marko/setup/x#6", "x");
		$fg__input_items && _patch_render($scope1_id, "__tests__/template.marko/setup/others#7", "others");
		_patch_let($scope1_id, "__tests__/template.marko/fill/open#3", open);
		_scope($scope1_id, {
			open,
			name,
			details,
			x: item.x,
			others
		}, "__tests__/template.marko", "1:2", {
			open: "2:8",
			name: "3:12",
			details: "3:21",
			x: "6:14",
			others: "6:20"
		});
	}, (item) => item.id, $scope0_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#2", $scope0_reason, 0);
	_for_of(input.pairs, ([first, ...pair]) => {
		const $scope3_id = _scope_id(), $fg__input_pairs = _filled_guard($scope0_reason, 1);
		$fg__input_pairs && _patch_write($scope3_id, "PatchMarkedWrite:second", pair[0], !$sg__input_pairs);
		let open = true;
		_html(`<button>${_text_mark($scope3_id, "#text/1", first, $wg__input_pairs, $scope0_reason, 1)}</button>${_el_mark($scope3_id, "#button/0")}`);
		const [, ...tail] = pair;
		$fg__input_pairs && _patch_write($scope3_id, "PatchMarkedWrite:tail", tail, !$sg__input_pairs);
		_if(() => {
			if (open) {
				const $scope4_id = _scope_id();
				_html(`<p>${_text_mark($scope4_id, "#text/0", pair[0] + ":" + tail.join("+"), $wg__input_pairs)}</p>`);
				_scope($scope4_id, {}, "__tests__/template.marko", "13:4");
				return 0;
			}
		}, $scope3_id, "#text/2", 1, 1, 0, 0, 1);
		_script($scope3_id, "__tests__/template.marko/effect#1");
		$fg__input_pairs && _patch_render($scope3_id, "__tests__/template.marko/setup/second#10", "second");
		$fg__input_pairs && _patch_render($scope3_id, "__tests__/template.marko/setup/tail#11", "tail");
		_patch_let($scope3_id, "__tests__/template.marko/fill/open#9", open);
		_scope($scope3_id, {
			open,
			second: pair[0],
			tail
		}, "__tests__/template.marko", "10:2", {
			open: "11:8",
			second: "14:13",
			tail: "14:24"
		});
	}, 0, $scope0_id, "#text/1", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#8", $scope0_reason, 1);
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
