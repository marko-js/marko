// template.marko
const $template = "<button>toggle</button><!><!>";
const $walks = " b%c";
const $setup = [[["PatchAwaitBody:#text/1", "__tests__/template.marko/shell#3"]], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko/shell#3": "__tests__/template.marko/shell#3 __tests__/template.marko/subscribe/open#1;b%;<!><!><!>",
	"__tests__/template.marko": [$setup, "; b%;<button>toggle</button><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_user = _write_guard($scope0_reason, 0), $sg__input_user = _server_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $open__closures = new Set();
	let open = true;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "#button/0")}`);
	_await($scope0_id, "#text/1", input.user, (user) => {
		const $scope1_id = _scope_id(), $fg__input_user = _filled_guard($scope0_reason, 0);
		$fg__input_user && _patch_write($scope1_id, "PatchMarkedWrite:name", user?.name, !$sg__input_user);
		$fg__input_user && _patch_write($scope1_id, "PatchMarkedWrite:user_title", user?.title, !$sg__input_user);
		const { name: $name, ...rest } = user || {};
		$fg__input_user && _patch_write($scope1_id, "PatchMarkedWrite:rest", rest, !$sg__input_user);
		_if(() => {
			if (open) {
				const $scope2_id = _scope_id();
				_html(`<p${_attr("title", user.title)}>${_text_mark($scope2_id, "#text/1", user.name + ":" + Object.keys(rest).join("+"), $wg__input_user)}</p>${_el_mark($scope2_id, "#p/0", $wg__input_user)}`);
				_client_guard($scope0_reason, 0) && _patch_render($scope2_id, "__tests__/template.marko/setup/user_title#6");
				_scope($scope2_id, {}, "__tests__/template.marko", "4:4");
				return 0;
			}
		}, $scope1_id, "#text/0", 1, 1, 0, 0, 1);
		$fg__input_user && _patch_render($scope1_id, "__tests__/template.marko/setup/name#4", "name");
		$fg__input_user && _patch_render($scope1_id, "__tests__/template.marko/setup/rest#5", "rest");
		$fg__input_user && _patch_render($scope1_id, "__tests__/template.marko/setup/user_title#6", "user_title");
		_subscribe($open__closures, _scope($scope1_id, {
			name: user?.name,
			rest,
			user_title: user?.title
		}, "__tests__/template.marko", "3:2", {
			name: "5:14",
			rest: "5:23",
			user_title: ["user.title", "3:8"]
		}), "__tests__/template.marko/subscribe/open#1");
	}, 1, 0, 1, $scope0_reason, 0);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/open#2", open);
	_scope($scope0_id, {
		open,
		"ClosureScopes:open/6": $open__closures
	}, "__tests__/template.marko", 0, { open: "1:6" });
}, 1);
