// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko/shell#3": "__tests__/template.marko/shell#3 !__tests__/template.marko/effect#0; b%;<button>toggle</button><!><!>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_users = _write_if($scope0_reason, 1), $wg__input_users__OR__input_labels = _write_guard($scope0_reason, 0), $wg__input_labels = _write_guard($scope0_reason, 2), $sg__input_labels = _server_guard($scope0_reason, 2), $wi__input_labels = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let $input_labels__closures;
	_for_of(input.users, ($user) => {
		const $scope1_id = _scope_id();
		let $for_content__name__closures;
		$input_labels__closures ||= new Set();
		_filled_guard($scope0_reason, 1) && _patch_write($scope1_id, "PatchMarkedWrite:name", $user?.name, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope1_id, "__tests__/template.marko/subscribers/name#6", "name");
		let open = true;
		_html(`<button>toggle</button>${_el_mark($scope1_id, "#button/0")}`);
		_if(() => {
			if (open) {
				const $scope2_id = _scope_id();
				$for_content__name__closures ||= new Set();
				_for_of(input.labels, (user) => {
					const $scope3_id = _scope_id();
					_html(`<p>${_text_mark($scope3_id, "#text/0", $user.name + user, $wg__input_users__OR__input_labels)}</p>`);
					_patch_render($scope3_id, "__tests__/template.marko/setup/name+user#7", _filled_guard($scope0_reason, 1) && "^^name", $scope0_reason, 0);
					_subscribe($wi__input_users && $for_content__name__closures, _scope($scope3_id, {
						user: $wi__input_users && user,
						_: _scope_with_id($scope2_id)
					}, "__tests__/template.marko", "6:6", { user: "6:10" }), "__tests__/template.marko/subscribe/name#2", $wg__input_users__OR__input_labels);
				}, 0, $scope2_id, "#text/0", $wg__input_labels, $wg__input_labels, 0, 0, 1);
				_client_guard($scope0_reason, 2) && _patch_render($scope2_id, "__tests__/template.marko/subscribe/input_labels#1");
				_subscribe($wi__input_labels && $input_labels__closures, _scope($scope2_id, {}, "__tests__/template.marko", "4:4"), "__tests__/template.marko/subscribe/input_labels#1", $wg__input_labels);
				return 0;
			}
		}, $scope1_id, "#text/1");
		_script($scope1_id, "__tests__/template.marko/effect#0");
		_patch_let($scope1_id, "__tests__/template.marko/fill/open#4", open);
		_scope($scope1_id, {
			open,
			name: $user?.name,
			_: _scope_with_id($scope0_id),
			"ClosureScopes:name/6": $wi__input_users && $for_content__name__closures
		}, "__tests__/template.marko", "1:2", {
			open: "2:8",
			name: "5:14"
		});
	}, "id", $scope0_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#3", $scope0_reason, 1);
	_scope($scope0_id, {
		input_labels: (!$sg__input_labels || _unfilled_if($scope0_reason, 1) || $input_labels__closures) && input.labels,
		"ClosureScopes:input_labels/5": $wi__input_labels && $input_labels__closures
	}, "__tests__/template.marko", 0, { input_labels: ["input.labels"] }) || _filled_guard($scope0_reason, 2) && (!$sg__input_labels || _unfilled_if($scope0_reason, 1) || $input_labels__closures) && _patch_write($scope0_id, "PatchMarkedWrite:input_labels", input.labels, !$sg__input_labels) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_labels#5", "input_labels");
}, 1);
