// template.marko
const $template = "<main><!><button>show</button></main>";
const $walks = "D%b l";
const $setup = [[], ["__tests__/template.marko/effect#2"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#2;D%b ;<main><!><button>show</button></main>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_title = _write_guard($scope0_reason, 0), $cg__input_title = _client_guard($scope0_reason, 0), $sg__input_title = _server_guard($scope0_reason, 0), $fg__input_title = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	$fg__input_title && _patch_write($scope0_id, "PatchMarkedWrite:input_title", input.title, !$sg__input_title);
	const getTitle = _bind_resume(() => input.title, "__tests__/template.marko/fn/$getTitle#0", $scope0_id);
	$fg__input_title && _patch_write($scope0_id, "PatchMarkedWrite:getTitle", getTitle, !$sg__input_title);
	const api = {
		label: input.title,
		[Symbol.iterator]: _bind_resume(function* () {
			yield getTitle;
		}, "__tests__/template.marko/fn/$api#1", $scope0_id)
	};
	let show = false;
	_html("<main>");
	_if(() => {
		if (show) {
			const $scope1_id = _scope_id();
			_html(`<p>${_text_mark($scope1_id, "#text/0", api.label, $wg__input_title)}:${_text_mark($scope1_id, "#text/1", [...api].length, $wg__input_title * 2)}</p>`);
			$cg__input_title && _patch_render($scope1_id, "__tests__/template.marko/setup/api#4");
			$cg__input_title && _patch_render($scope1_id, "__tests__/template.marko/setup/api_label#5");
			_scope($scope1_id, {}, "__tests__/template.marko", "10:4");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, 1, 0, 0, 1);
	_html(`<button>show</button>${_el_mark($scope0_id, "#button/1")}</main>`);
	_script($scope0_id, "__tests__/template.marko/effect#2");
	$fg__input_title && _patch_render($scope0_id, "__tests__/template.marko/setup/api#4", "api");
	$fg__input_title && _patch_render($scope0_id, "__tests__/template.marko/setup/api_label#5", "api_label");
	_patch_let($scope0_id, "__tests__/template.marko/fill/show#3", show);
	_scope($scope0_id, {
		input_title: input.title,
		getTitle,
		api,
		api_label: api.label
	}, "__tests__/template.marko", 0, {
		input_title: ["input.title"],
		getTitle: "1:8",
		api: "2:8",
		api_label: ["api.label", "2:8"]
	}) || ($fg__input_title && _patch_write($scope0_id, "PatchMarkedWrite:api", api, !$sg__input_title), $fg__input_title && _patch_write($scope0_id, "PatchMarkedWrite:api_label", api.label, !$sg__input_title));
}, 1);
