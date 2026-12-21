// template.marko
const $template = "<button class=open>inc</button><!><!>";
const $walks = " b%c";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko/shell#7": "__tests__/template.marko/shell#7 __tests__/template.marko/subscribe/n#2;D l%;<p> </p><!><!>",
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0; b%;<button class=open>inc</button><!><!>",
	"__tests__/template.marko/shell#5": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko/shell#7"]]], ";b%;<!><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_label = _write_guard($scope0_reason, 1), $cg__input_label = _client_guard($scope0_reason, 1), $ui__input_show = _unfilled_if($scope0_reason, 0), $sg__input_label = _server_guard($scope0_reason, 1), $fg__input_label2 = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $n__closures = new Set();
	let n = 0;
	_html(`<button class=open>inc</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_await($scope1_id, "#text/0", Promise.resolve(input.label), (x) => {
				const $scope2_id = _scope_id(), $fg__input_label = _filled_guard($scope0_reason, 1);
				$fg__input_label && _patch_write($scope2_id, "PatchMarkedWrite:x", x, !$sg__input_label);
				_html(`<p>${_text_mark($scope2_id, "#text/0", x, $wg__input_label, $scope0_reason, 1)}</p>`);
				_if(() => {
					if (n % 2) {
						const $scope3_id = _scope_id();
						_html(`<em>${_text_mark($scope3_id, "#text/0", x, $wg__input_label)}:${_text_mark($scope3_id, "#text/1", n, 2)}</em>`);
						$cg__input_label && _patch_render($scope3_id, "__tests__/template.marko/setup/x#8");
						_subscribe($n__closures, _scope($scope3_id, { "ClosureSignalIndex:n/8": 1 }, "__tests__/template.marko", "6:6"), "__tests__/template.marko/subscribe/n#3");
						return 0;
					}
				}, $scope2_id, "#text/1", 1, 1, 0, 0, 1);
				_script($scope2_id, "__tests__/template.marko/effect/x#1", 1, $fg__input_label);
				$fg__input_label && _patch_render($scope2_id, "__tests__/template.marko/setup/x#8", "x");
				_subscribe($n__closures, _scope($scope2_id, { x }, "__tests__/template.marko", "4:4", { x: "4:10" }), "__tests__/template.marko/subscribe/n#2");
			}, 1, 0, 0, $scope0_reason, 1);
			$cg__input_label && _patch_render($scope1_id, "__tests__/template.marko/setup/input_label#6");
			_scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "3:2");
			return 0;
		}
	}, $scope0_id, "#text/1", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko/shell#5"], $scope0_reason, 0);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	$fg__input_label2 && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_label#6", "input_label");
	_patch_let($scope0_id, "__tests__/template.marko/fill/n#4", n);
	_scope($scope0_id, {
		input_label: _write_if($scope0_reason, 0) && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.label,
		n,
		"ClosureScopes:n/8": $n__closures
	}, "__tests__/template.marko", 0, {
		input_label: ["input.label"],
		n: "1:6"
	}) || $fg__input_label2 && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !$sg__input_label);
}, 1);
