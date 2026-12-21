// template.marko
const $template = "<!><!><!><!>";
const $walks = "b%b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%b%;<!><!><!><!>",
	"__tests__/template.marko/shell#2": "__tests__/template.marko/shell#2 !__tests__/template.marko/effect#0; D l%;<button> </button><!><!>",
	"__tests__/template.marko/shell#7": "__tests__/template.marko/shell#7 !__tests__/template.marko/effect#1; D l%;<button> </button><!><!>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $sg__input_items = _server_guard($scope0_reason, 0), $wg__input_items = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_for_of(input.items, ({ id, ...item }) => {
		const $scope1_id = _scope_id(), $fg__input_items = _filled_guard($scope0_reason, 0);
		$fg__input_items && _patch_write($scope1_id, "PatchMarkedWrite:$data_x", item.data.x, !$sg__input_items);
		let open = true;
		const { data: { name, ...data } } = item;
		$fg__input_items && _patch_write($scope1_id, "PatchMarkedWrite:name", name, !$sg__input_items);
		$fg__input_items && _patch_write($scope1_id, "PatchMarkedWrite:data", data, !$sg__input_items);
		_html(`<button>${_text_mark($scope1_id, "#text/1", name, $wg__input_items, $scope0_reason, 0)}</button>${_el_mark($scope1_id, "#button/0")}`);
		_if(() => {
			if (open) {
				const $scope2_id = _scope_id();
				_html(`<p>${_text_mark($scope2_id, "#text/0", name + data.x + ":" + Object.keys(data).join("+"), $wg__input_items)}</p>`);
				_scope($scope2_id, {}, "__tests__/template.marko", "5:4");
				return 0;
			}
		}, $scope1_id, "#text/2", 1, 1, 0, 0, 1);
		_script($scope1_id, "__tests__/template.marko/effect#0");
		$fg__input_items && _patch_render($scope1_id, "__tests__/template.marko/setup/name#4", "name");
		$fg__input_items && _patch_render($scope1_id, "__tests__/template.marko/setup/data#5", "data");
		$fg__input_items && _patch_render($scope1_id, "__tests__/template.marko/setup/$data_x#6", "$data_x");
		_patch_let($scope1_id, "__tests__/template.marko/fill/open#3", open);
		_scope($scope1_id, {
			open,
			name,
			data,
			$data_x: item.data.x
		}, "__tests__/template.marko", "1:2", {
			open: "2:8",
			name: "3:20",
			data: "3:29",
			$data_x: ["$data.x", "3:18"]
		});
	}, (item) => item.id, $scope0_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#2", $scope0_reason, 0);
	_for_of(input.items, ({ id, ...item }) => {
		const $scope3_id = _scope_id(), $fg__input_items2 = _filled_guard($scope0_reason, 0);
		$fg__input_items2 && _patch_write($scope3_id, "PatchMarkedWrite:$data2_x", item.data.x, !$sg__input_items);
		let open = true;
		const { data: { name } } = item;
		$fg__input_items2 && _patch_write($scope3_id, "PatchMarkedWrite:name", name, !$sg__input_items);
		_html(`<button>${_text_mark($scope3_id, "#text/1", name, $wg__input_items, $scope0_reason, 0)}</button>${_el_mark($scope3_id, "#button/0")}`);
		_if(() => {
			if (open) {
				const $scope4_id = _scope_id();
				_html(`<p>${_text_mark($scope4_id, "#text/0", name + item.data.x, $wg__input_items)}</p>`);
				_scope($scope4_id, {}, "__tests__/template.marko", "13:4");
				return 0;
			}
		}, $scope3_id, "#text/2", 1, 1, 0, 0, 1);
		_script($scope3_id, "__tests__/template.marko/effect#1");
		$fg__input_items2 && _patch_render($scope3_id, "__tests__/template.marko/setup/name#9", "name");
		$fg__input_items2 && _patch_render($scope3_id, "__tests__/template.marko/setup/$data2_x#10", "$data2_x");
		_patch_let($scope3_id, "__tests__/template.marko/fill/open#8", open);
		_scope($scope3_id, {
			open,
			name,
			$data2_x: item.data.x
		}, "__tests__/template.marko", "9:2", {
			open: "10:8",
			name: "11:20",
			$data2_x: ["$data2.x", "11:18"]
		});
	}, (item) => item.id, $scope0_id, "#text/1", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#7", $scope0_reason, 0);
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
