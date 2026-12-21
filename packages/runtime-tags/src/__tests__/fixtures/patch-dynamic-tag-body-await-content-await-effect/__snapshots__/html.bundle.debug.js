// tags/card.marko
const $template$1 = "<button class=toggle>toggle</button><!><!>";
const $walks$1 = " b%c";
const $setup$1 = [[], ["__tests__/tags/card.marko/effect#0"]];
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

// template.marko
const $template = "<main><!></main>";
const $walks = "D%l";
const $setup = [[["PatchAwaitBody:#text/0", "__tests__/template.marko/shell#8"]]];
_shells({
	"__tests__/template.marko/content#5": "__tests__/template.marko/content#5",
	"__tests__/template.marko/shell#10": "__tests__/template.marko/shell#10;D l%;<b> </b><!><!>",
	"__tests__/template.marko/content#1": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko/shell#10"]]]],
	"__tests__/template.marko/shell#8": "__tests__/template.marko/shell#8;b%;<!><!><!>",
	"__tests__/template.marko": [$setup, ";D%;<main><!></main>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_w = _write_guard($scope0_reason, 5), $cg__input_note = _client_guard($scope0_reason, 7), $wg__input_note = _write_guard($scope0_reason, 7), $cg__input_w = _client_guard($scope0_reason, 5), $wg__input_inner = _write_guard($scope0_reason, 6), $cg__input_inner = _client_guard($scope0_reason, 6), $wi__input_outer__OR__input_w__OR__input_inner__OR__input_note = _write_if($scope0_reason, 2), $cg__input_outer = _client_guard($scope0_reason, 4), $wg__input_outer = _write_guard($scope0_reason, 4), $ui__input_outer = _unfilled_if($scope0_reason, 4), $wi__input_outer = _write_if($scope0_reason, 4), $sg__input_w = _server_guard($scope0_reason, 5), $ui__input_outer__OR__input_inner = _unfilled_if($scope0_reason, 0), $wi__input_w = _write_if($scope0_reason, 5);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_note__closures = new Set();
	const $input_inner__closures = new Set();
	const $input_w__closures = new Set();
	const $input_outer__closures = new Set();
	_html("<main>");
	_await($scope0_id, "#text/0", input.v, (v) => {
		const $scope1_id = _scope_id();
		_dynamic_tag($scope1_id, "#text/0", _client_renders($scope0_reason, 4) ? 0 : input.outer ? card_default : "div", {}, 10, _content_resume("__tests__/template.marko/content#1", () => {
			const $scope2_id = _scope_id(), $scope2_page = _page_render();
			const $scope2_reason = _scope_reason();
			_await($scope2_id, "#text/0", input.w, (w) => {
				const $scope3_id = _scope_id(), $fg__input_w = _filled_guard($scope0_reason, 5);
				const $await_content2__w__closures = new Set();
				$fg__input_w && _patch_write($scope3_id, "PatchMarkedWrite:w", w, !$sg__input_w) && _patch_subscribers($scope3_id, "__tests__/template.marko/subscribers/w#13", "w");
				_html(`<b>${_text_mark($scope3_id, "#text/0", w, $wg__input_w, $scope0_reason, 5)}</b>`);
				_dynamic_tag($scope3_id, "#text/1", _client_renders($scope0_reason, 6) ? 0 : input.inner ? card_default : "section", {}, 2, _content_resume("__tests__/template.marko/content#5", () => {
					const $scope4_id = _scope_id();
					const $scope4_reason = _scope_reason();
					_html(`<em>${_text_mark($scope4_id, "#text/0", input.note, $wg__input_note, $scope0_reason, 7)} ${_text_mark($scope4_id, "#text/1", w, $wg__input_w * 2, $scope0_reason, 5)}</em>`);
					_unfilled_if($scope0_reason, 7) && _patch_subscribe($scope4_id, "__tests__/template.marko/subscribe/input_note#6", $cg__input_note);
					_unfilled_if($scope0_reason, 5) && _patch_subscribe($scope4_id, "__tests__/template.marko/subscribe/w#7", $cg__input_w);
					_subscribe(_unfilled_if($scope0_reason, 5) && $await_content2__w__closures, _subscribe(_unfilled_if($scope0_reason, 7) && $input_note__closures, _scope($scope4_id, { _: $wi__input_outer__OR__input_w__OR__input_inner__OR__input_note && _scope_with_id($scope3_id) }, "__tests__/template.marko", "8:12"), $cg__input_note && "__tests__/template.marko/subscribe/input_note#6", $wg__input_w || $wg__input_note), $cg__input_w && "__tests__/template.marko/subscribe/w#7", $wg__input_w || $wg__input_note);
					$wg__input_w || $wg__input_note || _resume_branch($scope4_id);
				}, $scope3_id, ($scope) => [
					$scope && ($scope2_page || _filled_guard($scope0_reason, 7) && _patch_write($scope0_id, "PatchMarkedWrite:input_note", input.note) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_note#12", "input_note"), { input_note: input.note }),
					$scope && { _: $scope($scope0_id) },
					$scope && { _: $scope($scope1_id) },
					$scope && { _: $scope($scope2_id) }
				]), 0, $wg__input_inner, $scope0_reason, 6);
				_script($scope3_id, "__tests__/template.marko/effect/w#3", $wg__input_w || $wg__input_inner, $fg__input_w);
				_unfilled_if($scope0_reason, 6) && _patch_subscribe($scope3_id, "__tests__/template.marko/subscribe/input_inner#4", $cg__input_inner);
				_subscribe(_unfilled_if($scope0_reason, 6) && $input_inner__closures, _scope($scope3_id, {
					w,
					"ClosureScopes:w/12": $wi__input_w && $await_content2__w__closures
				}, "__tests__/template.marko", "5:8", { w: "5:14" }), $cg__input_inner && "__tests__/template.marko/subscribe/input_inner#4", $wg__input_w || $wg__input_inner);
				$wg__input_w || $wg__input_inner || _resume_branch($scope3_id);
			}, 1, 0, 0, $scope0_reason, 5);
			_unfilled_if($scope0_reason, 5) && _patch_subscribe($scope2_id, "__tests__/template.marko/subscribe/input_w#2", 1);
			$wi__input_outer__OR__input_w__OR__input_inner__OR__input_note && _subscribe(_unfilled_if($scope0_reason, 5) && $input_w__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "4:8"), $cg__input_w && "__tests__/template.marko/subscribe/input_w#2", 0);
			$wi__input_outer__OR__input_w__OR__input_inner__OR__input_note && _resume_branch($scope2_id);
		}, $scope1_id, ($scope2) => [$scope2 && ($scope0_page || (_filled_guard($scope0_reason, 5) && _patch_write($scope0_id, "PatchMarkedWrite:input_w", input.w) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_w#9", "input_w"), _filled_guard($scope0_reason, 6) && _patch_write($scope0_id, "PatchMarkedWrite:input_inner", input.inner) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_inner#11", "input_inner"), _filled_guard($scope0_reason, 7) && _patch_write($scope0_id, "PatchMarkedWrite:input_note", input.note) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_note#12", "input_note")), {
			input_note: input.note,
			input_inner: input.inner,
			input_w: input.w
		}), $scope2 && { _: $scope2($scope0_id) }]), 0, $wg__input_outer, $scope0_reason, 4);
		_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/input_outer#0", $cg__input_outer);
		$wi__input_outer__OR__input_w__OR__input_inner__OR__input_note && _subscribe(_unfilled_if($scope0_reason, 4) && $input_outer__closures, _scope($scope1_id, {}, "__tests__/template.marko", "3:4"), $cg__input_outer && "__tests__/template.marko/subscribe/input_outer#0", $wg__input_outer);
		$wg__input_outer || $wi__input_outer__OR__input_w__OR__input_inner__OR__input_note && _resume_branch($scope1_id);
	}, 1, 0, 1, $scope0_reason, 3);
	_html("</main>");
	_scope($scope0_id, {
		input_w: $wi__input_outer && ($ui__input_outer || _unfilled_if($scope0_reason, 5)) && input.w,
		input_inner: $wi__input_outer && ($ui__input_outer || _unfilled_if($scope0_reason, 6)) && input.inner,
		input_note: _write_if($scope0_reason, 0) && ($ui__input_outer__OR__input_inner || _unfilled_if($scope0_reason, 7)) && input.note,
		"ClosureScopes:input_note/11": _write_if($scope0_reason, 7) && $input_note__closures,
		"ClosureScopes:input_inner/10": _write_if($scope0_reason, 6) && $input_inner__closures,
		"ClosureScopes:input_w/9": $wi__input_w && $input_w__closures,
		"ClosureScopes:input_outer/8": $wi__input_outer && $ui__input_outer && $input_outer__closures
	}, "__tests__/template.marko", 0, {
		input_w: ["input.w"],
		input_inner: ["input.inner"],
		input_note: ["input.note"]
	}) || (_filled_guard($scope0_reason, 5) && $ui__input_outer && _patch_write($scope0_id, "PatchMarkedWrite:input_w", input.w, !$sg__input_w) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_w#9", "input_w"), _filled_guard($scope0_reason, 6) && $ui__input_outer && _patch_write($scope0_id, "PatchMarkedWrite:input_inner", input.inner, !_server_guard($scope0_reason, 6)) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_inner#11", "input_inner"), _filled_guard($scope0_reason, 7) && $ui__input_outer__OR__input_inner && _patch_write($scope0_id, "PatchMarkedWrite:input_note", input.note, !_server_guard($scope0_reason, 7)) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_note#12", "input_note"));
}, 1);
