// template.marko
const $template = "<button>add</button><!><!>";
const $walks = " b%c";
const $setup = [[], ["__tests__/template.marko_0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0; b%;<button>add</button><!><!>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_label = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	let count = 0;
	const text = input.label + count;
	let open = true;
	_html(`<button>add</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			_script($scope1_id, "__tests__/template.marko_1_text#0:7_$global_user_name#0:10", 0);
			_scope($scope1_id, {}, "__tests__/template.marko", "5:2");
			return 0;
		}
	}, $scope0_id, "#text/1");
	_script($scope0_id, "__tests__/template.marko_0");
	!_client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/template.marko_0_input_label#4_count#5/setup", $fg__input_label && "input_label");
	_patch_let($scope0_id, "__tests__/template.marko_0_count#5/fill", count);
	_patch_let($scope0_id, "__tests__/template.marko_0_open#8/fill", open);
	_scope($scope0_id, {
		input_label: input.label,
		count,
		text
	}, "__tests__/template.marko", 0, {
		input_label: ["input.label"],
		count: "1:6",
		text: "3:8"
	}) || $fg__input_label && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 0));
}, 1);
