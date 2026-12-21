// tags/keep.marko
const $template$2 = "<button>toggle</button><!><!>";
const $walks$2 = " b%c";
const $setup$2 = [[], ["__tests__/tags/keep.marko/effect#0"]];
_shells({ "__tests__/tags/keep.marko": "__tests__/tags/keep.marko !__tests__/tags/keep.marko/effect#0; b%;<button>toggle</button><!><!>" });
var keep_default = _template("__tests__/tags/keep.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_items = _write_guard($scope0_reason, 1), $wg__input_later = _write_guard($scope0_reason, 2), $fg__input_items = _filled_guard($scope0_reason, 1), $fg__input_later = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let open = false;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			_await($scope1_id, "#text/0", input.items.next(), (next) => {
				const $scope2_id = _scope_id();
				_dynamic_tag($scope2_id, "#text/0", _client_renders($scope0_reason, 1) ? 0 : next.value, {}, 0, 0, 0, $wg__input_items);
				_write_if($scope0_reason, 1) && _scope($scope2_id, {}, "__tests__/tags/keep.marko", "4:4");
			}, $wg__input_items, 1, 0, $scope0_reason, 1);
			_await($scope1_id, "#text/1", input.later, (body) => {
				const $scope3_id = _scope_id();
				_dynamic_tag($scope3_id, "#text/0", body, {}, 8, 0, 0, $wg__input_later);
				_write_if($scope0_reason, 2) && _scope($scope3_id, {}, "__tests__/tags/keep.marko", "5:4");
			}, $wg__input_later, 1, 0, $scope0_reason, 2);
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/tags/keep.marko/setup/input_items#2");
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "__tests__/tags/keep.marko/setup/input_later#3");
			_scope($scope1_id, {}, "__tests__/tags/keep.marko", "3:2");
			return 0;
		}
	}, $scope0_id, "#text/1");
	_script($scope0_id, "__tests__/tags/keep.marko/effect#0");
	$fg__input_items && _patch_render($scope0_id, "__tests__/tags/keep.marko/setup/input_items#2", "input_items");
	$fg__input_later && _patch_render($scope0_id, "__tests__/tags/keep.marko/setup/input_later#3", "input_later");
	_patch_let($scope0_id, "__tests__/tags/keep.marko/fill/open#1", open);
	_scope($scope0_id, {
		input_items: input.items,
		input_later: input.later,
		open
	}, "__tests__/tags/keep.marko", 0, {
		input_items: ["input.items"],
		input_later: ["input.later"],
		open: "1:6"
	}) || ($fg__input_items && _patch_write($scope0_id, "PatchMarkedWrite:input_items", input.items, !_server_guard($scope0_reason, 1)), $fg__input_later && _patch_write($scope0_id, "PatchMarkedWrite:input_later", input.later, !_server_guard($scope0_reason, 2)));
});

// tags/plain.marko
const $template$1 = "<p>plain</p>";
const $walks$1 = "b";
const $setup$1 = [[]];
_shells({ "__tests__/tags/plain.marko": "__tests__/tags/plain.marko,<p>plain</p>" });
var plain_default = _template("__tests__/tags/plain.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html("<p>plain</p>");
});

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
async function* yields(content) {
	yield content;
}
const $setup = [[]];
_shells({
	"__tests__/template.marko/content#2": "__tests__/template.marko/content#2",
	"__tests__/template.marko/content#0": "__tests__/template.marko/content#0",
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_yielded = _client_guard($scope0_reason, 3), $wg__input_yielded = _write_guard($scope0_reason, 3), $cg__input_later = _client_guard($scope0_reason, 4), $wg__input_later = _write_guard($scope0_reason, 4), $ui__input_keep = _unfilled_if($scope0_reason, 5), $wi__input_keep = _write_if($scope0_reason, 5);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_yielded__closures = new Set();
	const $input_later__closures = new Set();
	const Yielded = { content: _content_resume("__tests__/template.marko/content#0", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_html(`<b>${_text_mark($scope1_id, "#text/0", input.yielded, $wg__input_yielded, $scope0_reason, 3)}</b>`);
		_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/input_yielded#1", $cg__input_yielded);
		_subscribe(_unfilled_if($scope0_reason, 3) && $input_yielded__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }, "__tests__/template.marko", "7:2"), $cg__input_yielded && "__tests__/template.marko/subscribe/input_yielded#1", $wg__input_yielded);
		$wg__input_yielded || _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 3) && _patch_write($scope0_id, "PatchMarkedWrite:input_yielded", input.yielded) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_yielded#5", "input_yielded"), { input_yielded: input.yielded })]) };
	const Later = { content: _content_resume("__tests__/template.marko/content#2", () => {
		const $scope2_id = _scope_id();
		const $scope2_reason = _scope_reason();
		_html(`<b>${_text_mark($scope2_id, "#text/0", input.later, $wg__input_later, $scope0_reason, 4)}</b>`);
		_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope2_id, "__tests__/template.marko/subscribe/input_later#3", $cg__input_later);
		_subscribe(_unfilled_if($scope0_reason, 4) && $input_later__closures, _scope($scope2_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) }, "__tests__/template.marko", "8:2"), $cg__input_later && "__tests__/template.marko/subscribe/input_later#3", $wg__input_later);
		$wg__input_later || _resume_branch($scope2_id);
	}, $scope0_id, ($scope2) => [$scope2 && ($scope0_page || _filled_guard($scope0_reason, 4) && _patch_write($scope0_id, "PatchMarkedWrite:input_later", input.later) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_later#6", "input_later"), { input_later: input.later })]) };
	_dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 5) ? 0 : input.keep ? keep_default : plain_default, {
		items: yields(Yielded),
		later: input.keep && resolveAfter(Later, 1)
	}, 1, 0, 0, _write_guard($scope0_reason, 5), $scope0_reason, 5);
	$ui__input_keep && _patch_write($scope0_id, "PatchWrite:Yielded", Yielded, 1);
	$ui__input_keep && _patch_write($scope0_id, "PatchWrite:Later", Later, 1);
	_client_guard($scope0_reason, 5) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_keep+Yielded+Later#4");
	_scope($scope0_id, {
		input_yielded: $wi__input_keep && ($ui__input_keep || _unfilled_if($scope0_reason, 3)) && input.yielded,
		input_later: $wi__input_keep && ($ui__input_keep || _unfilled_if($scope0_reason, 4)) && input.later,
		Yielded: $ui__input_keep && Yielded,
		Later: $ui__input_keep && Later,
		"ClosureScopes:input_yielded/9": _write_if($scope0_reason, 3) && $input_yielded__closures,
		"ClosureScopes:input_later/10": _write_if($scope0_reason, 4) && $input_later__closures
	}, "__tests__/template.marko", 0, {
		input_yielded: ["input.yielded"],
		input_later: ["input.later"],
		Yielded: "7:9",
		Later: "8:9"
	}) || (_filled_guard($scope0_reason, 3) && $ui__input_keep && _patch_write($scope0_id, "PatchMarkedWrite:input_yielded", input.yielded, !_server_guard($scope0_reason, 3)) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_yielded#5", "input_yielded"), _filled_guard($scope0_reason, 4) && $ui__input_keep && _patch_write($scope0_id, "PatchMarkedWrite:input_later", input.later, !_server_guard($scope0_reason, 4)) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_later#6", "input_later"));
}, 1);
