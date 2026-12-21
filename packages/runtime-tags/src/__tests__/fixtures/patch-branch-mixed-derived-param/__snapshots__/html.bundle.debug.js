// template.marko
const $template = "<main><!><button>+</button></main>";
const $walks = "D%b l";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0;D%b ;<main><!><button>+</button></main>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_min = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let count = 0;
	const limit = input.min + 1;
	_html("<main>");
	_if(() => {
		if (count > limit) {
			const $scope1_id = _scope_id();
			_html("<p>over</p>");
			_scope($scope1_id, {}, "__tests__/template.marko", "4:4");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, 1, 0, 0, 1);
	_html(`<button>+</button>${_el_mark($scope0_id, "#button/1")}</main>`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_render($scope0_id, "__tests__/template.marko/setup/count+limit#2", $fg__input_min && "limit");
	_patch_let($scope0_id, "__tests__/template.marko/fill/count#1", count);
	_scope($scope0_id, {
		count,
		limit
	}, "__tests__/template.marko", 0, {
		count: "1:6",
		limit: "2:8"
	}) || $fg__input_min && _patch_write($scope0_id, "PatchMarkedWrite:limit", limit, !_server_guard($scope0_reason, 0));
}, 1);
