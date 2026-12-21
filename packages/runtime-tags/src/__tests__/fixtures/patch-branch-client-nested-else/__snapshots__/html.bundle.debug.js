// template.marko
const $template = "<main><!><button>+</button></main>";
const $walks = "D%b l";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0;D%b ;<main><!><button>+</button></main>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_on = _write_if($scope0_reason, 0), $wg__input_on = _write_guard($scope0_reason, 0), $fg__input_on = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let open = false;
	_html("<main>");
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			_if(() => {
				if (input.on) {
					const $scope2_id = _scope_id();
					_html("<p>on</p>");
					$wi__input_on && _scope($scope2_id, {}, "__tests__/template.marko", "4:6");
					return 0;
				} else {
					const $scope3_id = _scope_id();
					_html("<span>off</span>");
					$wi__input_on && _scope($scope3_id, {}, "__tests__/template.marko", "7:6");
					return 1;
				}
			}, $scope1_id, "#text/0", $wg__input_on, $wg__input_on, 0, 0, 1);
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_on#2");
			_scope($scope1_id, {}, "__tests__/template.marko", "3:4");
			return 0;
		}
	}, $scope0_id, "#text/0");
	_html(`<button>+</button>${_el_mark($scope0_id, "#button/1")}</main>`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	$fg__input_on && _patch_render($scope0_id, "__tests__/template.marko/setup/input_on#2", "input_on");
	_patch_let($scope0_id, "__tests__/template.marko/fill/open#1", open);
	_scope($scope0_id, {
		input_on: input.on,
		open
	}, "__tests__/template.marko", 0, {
		input_on: ["input.on"],
		open: "1:6"
	}) || $fg__input_on && _patch_write($scope0_id, "PatchMarkedWrite:input_on", input.on, !_server_guard($scope0_reason, 0));
}, 1);
