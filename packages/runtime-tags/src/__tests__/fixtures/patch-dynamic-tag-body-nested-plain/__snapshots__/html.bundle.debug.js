// tags/card.marko
const $template$2 = "<button class=toggle>toggle</button><!><!>";
const $walks$2 = " b%c";
const $setup$2 = [[], ["__tests__/tags/card.marko/effect#0"]];
_shells({ "__tests__/tags/card.marko": "__tests__/tags/card.marko !__tests__/tags/card.marko/effect#0; b%;<button class=toggle>toggle</button><!><!>" });
var card_default = _template("__tests__/tags/card.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_content = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let open = true;
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			_dynamic_tag($scope1_id, "#text/0", input.content, {}, 0, 0, 0, _write_guard($scope0_reason, 0));
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "__tests__/tags/card.marko/setup/input_content#2");
			_scope($scope1_id, {}, "__tests__/tags/card.marko", "3:2");
			return 0;
		}
	}, $scope0_id, "#text/1");
	_script($scope0_id, "__tests__/tags/card.marko/effect#0");
	$fg__input_content && _patch_render($scope0_id, "__tests__/tags/card.marko/setup/input_content#2", "input_content");
	_patch_let($scope0_id, "__tests__/tags/card.marko/fill/open#1", open);
	_scope($scope0_id, {
		input_content: input.content,
		open
	}, "__tests__/tags/card.marko", 0, {
		input_content: ["input.content"],
		open: "1:6"
	}) || $fg__input_content && _patch_write($scope0_id, "PatchMarkedWrite:input_content", input.content, !_server_guard($scope0_reason, 0));
});

// tags/plain.marko
const $template$1 = "<section><!></section>";
const $walks$1 = "D%l";
const $setup$1 = [[]];
_shells({ "__tests__/tags/plain.marko": "__tests__/tags/plain.marko;D%;<section><!></section>" });
var plain_default = _template("__tests__/tags/plain.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<section>");
	_dynamic_tag($scope0_id, "#text/0", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</section>");
	_scope($scope0_id, {}, "__tests__/tags/plain.marko", 0);
});

// template.marko
const $template = "<main><!></main>";
const $walks = "D%l";
const $setup = [[]];
_shells({
	"__tests__/template.marko/content#2": "__tests__/template.marko/content#2",
	"__tests__/template.marko/content#0": "__tests__/template.marko/content#0",
	"__tests__/template.marko": "__tests__/template.marko;D%;<main><!></main>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_note = _client_guard($scope0_reason, 4), $wg__input_note = _write_guard($scope0_reason, 4), $cg__input_p = _client_guard($scope0_reason, 3), $wg__input_p = _write_guard($scope0_reason, 3), $wi__input_on__OR__input_p__OR__input_note = _write_if($scope0_reason, 1), $ui__input_on = _unfilled_if($scope0_reason, 2), $ui__input_on__OR__input_p = _unfilled_if($scope0_reason, 0);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_note__closures = new Set();
	const $input_p__closures = new Set();
	_html("<main>");
	_dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 2) ? 0 : input.on ? card_default : "div", {}, 10, _content_resume("__tests__/template.marko/content#0", () => {
		const $scope1_id = _scope_id(), $scope1_page = _page_render();
		const $scope1_reason = _scope_reason();
		_dynamic_tag($scope1_id, "#text/0", _client_renders($scope0_reason, 3) ? 0 : input.p ? plain_default : "span", {}, 2, _content_resume("__tests__/template.marko/content#2", () => {
			const $scope2_id = _scope_id();
			const $scope2_reason = _scope_reason();
			_html(`<em>${_text_mark($scope2_id, "#text/0", input.note, $wg__input_note, $scope0_reason, 4)}</em>`);
			_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope2_id, "__tests__/template.marko/subscribe/input_note#3", $cg__input_note);
			_subscribe(_unfilled_if($scope0_reason, 4) && $input_note__closures, _scope($scope2_id, { _: $wi__input_on__OR__input_p__OR__input_note && _scope_with_id($scope1_id) }, "__tests__/template.marko", "5:8"), $cg__input_note && "__tests__/template.marko/subscribe/input_note#3", $wg__input_note);
			$wg__input_note || _resume_branch($scope2_id);
		}, $scope1_id, ($scope) => [$scope && ($scope1_page || _filled_guard($scope0_reason, 4) && _patch_write($scope0_id, "PatchMarkedWrite:input_note", input.note) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_note#5", "input_note"), { input_note: input.note }), $scope && { _: $scope($scope0_id) }]), 0, $wg__input_p, $scope0_reason, 3);
		_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/input_p#1", $cg__input_p);
		$wi__input_on__OR__input_p__OR__input_note && _subscribe(_unfilled_if($scope0_reason, 3) && $input_p__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "4:6"), $cg__input_p && "__tests__/template.marko/subscribe/input_p#1", $wg__input_p);
		$wg__input_p || $wi__input_on__OR__input_p__OR__input_note && _resume_branch($scope1_id);
	}, $scope0_id, ($scope2) => [$scope2 && ($scope0_page || (_filled_guard($scope0_reason, 3) && _patch_write($scope0_id, "PatchMarkedWrite:input_p", input.p) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_p#4", "input_p"), _filled_guard($scope0_reason, 4) && _patch_write($scope0_id, "PatchMarkedWrite:input_note", input.note) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_note#5", "input_note")), {
		input_note: input.note,
		input_p: input.p
	})]), 0, _write_guard($scope0_reason, 2), $scope0_reason, 2);
	_html("</main>");
	_scope($scope0_id, {
		input_p: _write_if($scope0_reason, 2) && ($ui__input_on || _unfilled_if($scope0_reason, 3)) && input.p,
		input_note: _write_if($scope0_reason, 0) && ($ui__input_on__OR__input_p || _unfilled_if($scope0_reason, 4)) && input.note,
		"ClosureScopes:input_note/7": _write_if($scope0_reason, 4) && $input_note__closures,
		"ClosureScopes:input_p/6": _write_if($scope0_reason, 3) && $input_p__closures
	}, "__tests__/template.marko", 0, {
		input_p: ["input.p"],
		input_note: ["input.note"]
	}) || (_filled_guard($scope0_reason, 3) && $ui__input_on && _patch_write($scope0_id, "PatchMarkedWrite:input_p", input.p, !_server_guard($scope0_reason, 3)) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_p#4", "input_p"), _filled_guard($scope0_reason, 4) && $ui__input_on__OR__input_p && _patch_write($scope0_id, "PatchMarkedWrite:input_note", input.note, !_server_guard($scope0_reason, 4)) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_note#5", "input_note"));
}, 1);
