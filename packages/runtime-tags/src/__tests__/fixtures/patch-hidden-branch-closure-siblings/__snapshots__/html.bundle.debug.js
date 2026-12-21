// template.marko
const $template = "<!><!><!><!>";
const $walks = "b%b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%b%;<!><!><!><!>",
	"__tests__/template.marko/shell#4": "__tests__/template.marko/shell#4 !__tests__/template.marko/effect#0; b%;<button class=a>a</button><!><!>",
	"__tests__/template.marko/shell#7": "__tests__/template.marko/shell#7 !__tests__/template.marko/effect#2; b%;<button class=b>b</button><!><!>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_label = _write_guard($scope0_reason, 1), $wi__input_label = _write_if($scope0_reason, 1), $cg__input_label = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			let open = true;
			_html(`<button class=a>a</button>${_el_mark($scope1_id, "#button/0")}`);
			_if(() => {
				if (open) {
					const $scope2_id = _scope_id();
					_html(`<span>${_text_mark($scope2_id, "#text/0", input.label, $wg__input_label)}</span>`);
					$cg__input_label && _patch_render($scope2_id, "__tests__/template.marko/subscribe/input_label#1");
					_subscribe($wi__input_label && $input_label__closures, _scope($scope2_id, {}, "__tests__/template.marko", "4:4"), "__tests__/template.marko/subscribe/input_label#1", $wg__input_label);
					return 0;
				}
			}, $scope1_id, "#text/1", 1, 1, 0, 0, 1);
			_script($scope1_id, "__tests__/template.marko/effect#0");
			_patch_let($scope1_id, "__tests__/template.marko/fill/open#5", open);
			_scope($scope1_id, {
				open,
				_: _scope_with_id($scope0_id)
			}, "__tests__/template.marko", "1:2", { open: "2:8" });
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko/shell#4"], $scope0_reason, 0);
	_if(() => {
		if (input.other) {
			const $scope3_id = _scope_id();
			let open2 = false;
			_html(`<button class=b>b</button>${_el_mark($scope3_id, "#button/0")}`);
			_if(() => {
				if (open2) {
					const $scope4_id = _scope_id();
					_html(`<i>${_text_mark($scope4_id, "#text/0", input.label, $wg__input_label)}</i>`);
					$cg__input_label && _patch_render($scope4_id, "__tests__/template.marko/subscribe/input_label#3");
					_subscribe($wi__input_label && $input_label__closures, _scope($scope4_id, { "ClosureSignalIndex:input_label/7": $wi__input_label && 1 }, "__tests__/template.marko", "9:4"), "__tests__/template.marko/subscribe/input_label#3", $wg__input_label);
					return 0;
				}
			}, $scope3_id, "#text/1", 1, 1, 0, 0, 1);
			_script($scope3_id, "__tests__/template.marko/effect#2");
			_patch_let($scope3_id, "__tests__/template.marko/fill/open2#8", open2);
			_scope($scope3_id, {
				open2,
				_: _scope_with_id($scope0_id)
			}, "__tests__/template.marko", "6:2", { open2: "7:8" });
			return 0;
		}
	}, $scope0_id, "#text/1", 1, _write_guard($scope0_reason, 2), 1, 0, 0, ["__tests__/template.marko/shell#7"], $scope0_reason, 2);
	_scope($scope0_id, {
		input_label: input.label,
		"ClosureScopes:input_label/7": $wi__input_label && $input_label__closures
	}, "__tests__/template.marko", 0, { input_label: ["input.label"] }) || _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_label#6", "input_label");
}, 1);
