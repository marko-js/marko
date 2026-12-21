// template.marko
const $template = "<main><!><button>+</button></main>";
const $walks = "D%b l";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0;D%b ;<main><!><button>+</button></main>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_items = _write_guard($scope0_reason, 0), $fg__input_items = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let count = 0;
	_html("<main>");
	_if(() => {
		if (count > 1) {
			const $scope1_id = _scope_id();
			_for_of(input.items, (item) => {
				const $scope2_id = _scope_id();
				_html(`<p>${_text_mark($scope2_id, "#text/0", item, $wg__input_items)}</p>`);
				_write_if($scope0_reason, 0) && _scope($scope2_id, {}, "__tests__/template.marko", "4:6");
			}, 0, $scope1_id, "#text/0", $wg__input_items, $wg__input_items, 0, 0, 1);
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_items#2");
			_scope($scope1_id, {}, "__tests__/template.marko", "3:4");
			return 0;
		}
	}, $scope0_id, "#text/0");
	_html(`<button>+</button>${_el_mark($scope0_id, "#button/1")}</main>`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	$fg__input_items && _patch_render($scope0_id, "__tests__/template.marko/setup/input_items#2", "input_items");
	_patch_let($scope0_id, "__tests__/template.marko/fill/count#1", count);
	_scope($scope0_id, {
		input_items: input.items,
		count
	}, "__tests__/template.marko", 0, {
		input_items: ["input.items"],
		count: "1:6"
	}) || $fg__input_items && _patch_write($scope0_id, "PatchMarkedWrite:input_items", input.items, !_server_guard($scope0_reason, 0));
}, 1);
