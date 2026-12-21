// tags/host.marko
const $template$1 = "<button class=flag>f</button><!><!><!>";
const $walks$1 = " b%b%c";
const $setup$1 = [[], ["__tests__/tags/host.marko/effect#0"]];
_shells({
	"__tests__/tags/host.marko/content#1": "__tests__/tags/host.marko/content#1",
	"__tests__/tags/host.marko": "__tests__/tags/host.marko !__tests__/tags/host.marko/effect#0; b%b%;<button class=flag>f</button><!><!><!>",
	"__tests__/tags/host.marko/shell#5": "__tests__/tags/host.marko/shell#5;b%;<!><!><!>"
});
var host_default = _template("__tests__/tags/host.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 7), $wg__input_label = _write_guard($scope0_reason, 7), $wi__input_wrap__OR__input_show__OR__input_native__OR__input_label = _write_if($scope0_reason, 3), $ui__input_wrap__OR__input_show = _unfilled_if($scope0_reason, 0), $ui__input_wrap__OR__input_show__OR__input_native = _unfilled_if($scope0_reason, 2), $fg__input_wrap = _filled_guard($scope0_reason, 4), $fg__input_native = _filled_guard($scope0_reason, 6), $cg__input_show = _client_guard($scope0_reason, 5);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	let $input_label__closures;
	let flag = false;
	_html(`<button class=flag>f</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (flag) {
			const $scope1_id = _scope_id();
			_dynamic_tag($scope1_id, "#text/0", input.wrap, {}, 0, 0, 0, _write_guard($scope0_reason, 4));
			_client_guard($scope0_reason, 4) && _patch_render($scope1_id, "__tests__/tags/host.marko/setup/input_wrap#4");
			_scope($scope1_id, {}, "__tests__/tags/host.marko", "3:2");
			return 0;
		}
	}, $scope0_id, "#text/1");
	_if(() => {
		if (input.show) {
			const $scope2_id = _scope_id();
			$input_label__closures ||= new Set();
			_dynamic_tag($scope2_id, "#text/0", _client_renders($scope0_reason, 1) ? 0 : input.native ? "section" : input.wrap, {}, 10, _content_resume("__tests__/tags/host.marko/content#1", () => {
				const $scope3_id = _scope_id();
				const $scope3_reason = _scope_reason();
				_html(`<i>${_text_mark($scope3_id, "#text/0", input.label, $wg__input_label, $scope0_reason, 7)}</i>`);
				_unfilled_if($scope0_reason, 7) && _patch_subscribe($scope3_id, "__tests__/tags/host.marko/subscribe/input_label#2", $cg__input_label);
				_subscribe(_unfilled_if($scope0_reason, 7) && $input_label__closures, _scope($scope3_id, { _: $wi__input_wrap__OR__input_show__OR__input_native__OR__input_label && _scope_with_id($scope2_id) }, "__tests__/tags/host.marko", "5:6"), $cg__input_label && "__tests__/tags/host.marko/subscribe/input_label#2", $wg__input_label);
				$wg__input_label || _resume_branch($scope3_id);
			}, $scope2_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 7) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label) && _patch_subscribers($scope0_id, "__tests__/tags/host.marko/subscribers/input_label#9", "input_label"), { input_label: input.label }), $scope && { _: $scope($scope0_id) }]), 0, _write_guard($scope0_reason, 1), $scope0_reason, 1);
			_patch_render($scope2_id, "__tests__/tags/host.marko/setup/input_wrap+input_native#8", ((_filled_guard($scope0_reason, 4) ? " ^input_wrap" : "") + (_filled_guard($scope0_reason, 6) ? " ^input_native" : "")).slice(1), $scope0_reason, 1);
			$wi__input_wrap__OR__input_show__OR__input_native__OR__input_label && _scope($scope2_id, { _: _scope_with_id($scope0_id) }, "__tests__/tags/host.marko", "4:2");
			return 0;
		}
	}, $scope0_id, "#text/2", 1, _write_guard($scope0_reason, 5), 1, 0, 0, ["__tests__/tags/host.marko/shell#5"], $scope0_reason, 5);
	_script($scope0_id, "__tests__/tags/host.marko/effect#0");
	$fg__input_wrap && _patch_render($scope0_id, "__tests__/tags/host.marko/setup/input_wrap#4", "input_wrap");
	$fg__input_wrap && $cg__input_show && _patch_render($scope0_id, "__tests__/tags/host.marko/setup/input_wrap#6", "input_wrap");
	$fg__input_native && $cg__input_show && _patch_render($scope0_id, "__tests__/tags/host.marko/setup/input_native#7", "input_native");
	_patch_let($scope0_id, "__tests__/tags/host.marko/fill/flag#3", flag);
	_scope($scope0_id, {
		input_wrap: input.wrap,
		input_native: _write_if($scope0_reason, 0) && ($ui__input_wrap__OR__input_show || _unfilled_if($scope0_reason, 1)) && input.native,
		input_label: _write_if($scope0_reason, 2) && ($ui__input_wrap__OR__input_show__OR__input_native || _unfilled_if($scope0_reason, 7)) && input.label,
		flag,
		"ClosureScopes:input_label/12": _write_if($scope0_reason, 7) && $input_label__closures
	}, "__tests__/tags/host.marko", 0, {
		input_wrap: ["input.wrap"],
		input_native: ["input.native"],
		input_label: ["input.label"],
		flag: "1:6"
	}) || ($fg__input_wrap && _patch_write($scope0_id, "PatchMarkedWrite:input_wrap", input.wrap, !_server_guard($scope0_reason, 4)), $fg__input_native && $ui__input_wrap__OR__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_native", input.native, !_server_guard($scope0_reason, 6)), _filled_guard($scope0_reason, 7) && $ui__input_wrap__OR__input_show__OR__input_native && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 7)) && _patch_subscribers($scope0_id, "__tests__/tags/host.marko/subscribers/input_label#9", "input_label"));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<main>${_w0}</main>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `D/${_w0}&l`)($walks$1);
const $setup = [
	[],
	[],
	["#childScope/0>", $setup$1]
];
_shells({
	"__tests__/template.marko/content#0": "__tests__/template.marko/content#0 !__tests__/template.marko/effect#1",
	"__tests__/template.marko": [$setup, `;${((_w0) => `D/${_w0}&l`)($walks$1)};${((_w0) => `<main>${_w0}</main>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_show = _updates_from($scope0_reason, 2), $uf__input_native = _updates_from($scope0_reason, 3);
	const $scope0_id = _scope_id();
	_html("<main>");
	_set_scope_reason($uf__input_show << 1 | $uf__input_native << 3 | _updates_from($scope0_reason, 0) << 5 | _updates_from($scope0_reason, 1) << 7 | $uf__input_show << 11 | $uf__input_native << 13 | _updates_from($scope0_reason, 4) << 15);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 1);
	host_default({
		show: input.show,
		native: input.native,
		label: input.label,
		wrap: attrTag({ content: _content_resume("__tests__/template.marko/content#0", ({ content }) => {
			const $scope1_reason = _scope_reason();
			const $scope1_id = _scope_id();
			_patch_write($scope1_id, "PatchMarkedWrite:content", content);
			let open = true;
			_html(`<button class=toggle>t</button>${_el_mark($scope1_id, "#button/0")}`);
			_if(() => {
				if (open) {
					const $scope2_id = _scope_id();
					_dynamic_tag($scope2_id, "#text/0", content, {}, 0, 0, 0, _write_guard($scope1_reason, 0));
					_scope($scope2_id, {}, "__tests__/template.marko", "6:8");
					return 0;
				}
			}, $scope1_id, "#text/1");
			_script($scope1_id, "__tests__/template.marko/effect#1");
			_patch_render($scope1_id, "__tests__/template.marko/setup/content#3", "content");
			_patch_let($scope1_id, "__tests__/template.marko/fill/open#2", open);
			_scope($scope1_id, {
				content,
				open
			}, "__tests__/template.marko", "3:6", {
				content: "3:14",
				open: "4:12"
			});
		}, $scope0_id) })
	});
	_patch_child_end();
	_html("</main>");
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
