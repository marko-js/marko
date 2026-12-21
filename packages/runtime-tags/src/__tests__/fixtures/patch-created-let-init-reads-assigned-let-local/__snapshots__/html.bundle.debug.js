// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko/shell#2": "__tests__/template.marko/shell#2 !__tests__/template.marko/effect#0; D l D ;<span> </span><button> </button>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_a = _client_guard($scope0_reason, 1), $fg__input_a = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			let x = 1;
			let y = x;
			const k = y + 1;
			_html(`<span>${_text_mark($scope1_id, "#text/1", input.a, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</span>${_el_mark($scope1_id, "#span/0")}<button>${_text_mark($scope1_id, "#text/3", x + input.a)}</button>${_el_mark($scope1_id, "#button/2")}`);
			_script($scope1_id, "__tests__/template.marko/effect#0");
			_script($scope1_id, "__tests__/template.marko/effect/y#1");
			$cg__input_a && _patch_render($scope1_id, "__tests__/template.marko/setup/input_a#4");
			!$cg__input_a && _patch_render($scope1_id, "__tests__/template.marko/setup/input_a+x#5", _filled_guard($scope0_reason, 1) && "^input_a");
			_patch_let($scope1_id, "__tests__/template.marko/fill/x#3", x);
			_scope($scope1_id, {
				x: _write_if($scope0_reason, 1) && x,
				y,
				k,
				_: _scope_with_id($scope0_id)
			}, "__tests__/template.marko", "1:2", {
				x: "2:8",
				y: "3:8",
				k: "4:10"
			});
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko/shell#2"], $scope0_reason, 0);
	$fg__input_a && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_a#4", "input_a");
	_scope($scope0_id, { input_a: input.a }, "__tests__/template.marko", 0, { input_a: ["input.a"] }) || $fg__input_a && _patch_write($scope0_id, "PatchMarkedWrite:input_a", input.a, !_server_guard($scope0_reason, 1));
}, 1);
