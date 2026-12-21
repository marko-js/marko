// template.marko
const $template = "<button>t</button><!><!>";
const $walks = " b%c";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0; b%;<button>t</button><!><!>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_opts_show = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let on = true;
	_html(`<button>t</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (input.opts.show && on) {
			const $scope1_id = _scope_id();
			_html("<span>shown</span>");
			_scope($scope1_id, {}, "__tests__/template.marko", "3:2");
			return 0;
		}
	}, $scope0_id, "#text/1", 1, 1, 0, 0, 1);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	!_client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_opts_show+on#2", $fg__input_opts_show && "input_opts_show");
	_patch_let($scope0_id, "__tests__/template.marko/fill/on#1", on);
	_scope($scope0_id, {
		input_opts_show: input.opts?.show,
		on
	}, "__tests__/template.marko", 0, {
		input_opts_show: ["input.opts.show"],
		on: "1:6"
	}) || $fg__input_opts_show && _patch_write($scope0_id, "PatchMarkedWrite:input_opts_show", input.opts?.show, !_server_guard($scope0_reason, 0));
}, 1);
